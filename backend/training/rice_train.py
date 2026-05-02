import torch
import torchvision.transforms as transforms
from torch.utils.data import DataLoader
from torchvision.datasets import ImageFolder
from timm import create_model
import torch.nn as nn
import torch.optim as optim

# Path
# Local Path (Windows)
# DATA_DIR = r"C:\Users\compu\Documents\Rice Leaf Disease Images"

# Colab Path
DATA_DIR = "/content/drive/MyDrive/Colab Notebooks/Rice Leaf Disease Images/Rice Leaf Disease Images"

# Hyperparameters
BATCH_SIZE = 16
LR = 1e-4
EPOCHS = 5
NUM_CLASSES = 4

# Transforms
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.RandomHorizontalFlip(),
    transforms.RandomRotation(15),
    transforms.ColorJitter(brightness=0.2, contrast=0.2),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406],
                         [0.229, 0.224, 0.225])
])

# Dataset
dataset = ImageFolder(DATA_DIR, transform=transform)

train_size = int(0.8 * len(dataset))
val_size = len(dataset) - train_size
train_dataset, val_dataset = torch.utils.data.random_split(
    dataset, [train_size, val_size]
)

train_loader = DataLoader(train_dataset, batch_size=BATCH_SIZE, shuffle=True)
val_loader = DataLoader(val_dataset, batch_size=BATCH_SIZE, shuffle=False)

# Model (EfficientNet)
model = create_model('tf_efficientnet_b0_ns', pretrained=True)
model.classifier = nn.Linear(model.classifier.in_features, NUM_CLASSES)

# Freeze backbone
for param in model.parameters():
    param.requires_grad = False
for param in model.classifier.parameters():
    param.requires_grad = True

# Device
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)

# Loss & Optimizer
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.classifier.parameters(), lr=LR)

# Training
print("\nClass mapping:")
for idx, cls in enumerate(dataset.classes):
    print(f"{idx}: {cls}")

print("\nTraining started...")
for epoch in range(EPOCHS):
    model.train()
    correct = 0
    total = 0

    for images, labels in train_loader:
        images, labels = images.to(device), labels.to(device)

        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()

        _, preds = torch.max(outputs, 1)
        correct += (preds == labels).sum().item()
        total += labels.size(0)

    print(f"Epoch {epoch+1}/{EPOCHS} - Train Acc: {correct/total:.4f}")

# Validation
model.eval()
correct = 0
total = 0

with torch.no_grad():
    for images, labels in val_loader:
        images, labels = images.to(device), labels.to(device)
        outputs = model(images)
        _, preds = torch.max(outputs, 1)
        correct += (preds == labels).sum().item()
        total += labels.size(0)

print(f"Validation Accuracy: {correct/total:.4f}")

# ===============================
# SAVE AND EXPORT
# ===============================
MODEL_SAVE_PATH = "/content/drive/MyDrive/Colab Notebooks/Rice Leaf Disease Images/kura_rice_model.pth"

torch.save({
    "model_state_dict": model.state_dict(),
    "class_names": dataset.classes
}, MODEL_SAVE_PATH)

print("Model saved to:", MODEL_SAVE_PATH)

# ONNX Export
ONNX_PATH = MODEL_SAVE_PATH.replace(".pth", ".onnx")
model.eval()
dummy_input = torch.randn(1, 3, 224, 224).to(device)

torch.onnx.export(
    model,
    dummy_input,
    ONNX_PATH,
    export_params=True,
    opset_version=12,
    do_constant_folding=True,
    input_names=['input'],
    output_names=['output'],
    dynamic_axes={'input': {0: 'batch_size'}, 'output': {0: 'batch_size'}}
)

print("ONNX model exported to:", ONNX_PATH)
