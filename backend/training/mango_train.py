# =====================================================
# EfficientNet Mango Leaf Disease Classification (Multi-class)
# GitHub Balancing Technique: WeightedRandomSampler
# =====================================================

# ===============================
# 1. Imports
# ===============================
import os
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import Dataset, DataLoader, WeightedRandomSampler
from PIL import Image
import torchvision.transforms as transforms
from timm import create_model
from tqdm import tqdm

from sklearn.metrics import confusion_matrix, classification_report, f1_score
from collections import Counter

# ===============================
# 2. Dataset Path
# ===============================
# Local Path (Windows)
DATASET_DIR = r"C:\Users\compu\Documents\MangoLeafBD Dataset"

# Colab Path (uncomment if using Colab)
# DATASET_DIR = "/content/drive/MyDrive/Colab Notebooks/MangoLeafBD Dataset"

# ===============================
# 3. Hyperparameters
# ===============================
BATCH_SIZE = 16
LR = 1e-4
EPOCHS = 5

# ===============================
# 4. Transforms
# ===============================
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.RandomHorizontalFlip(),
    transforms.RandomRotation(15),
    transforms.ToTensor(),
    transforms.Normalize(
        [0.485, 0.456, 0.406],
        [0.229, 0.224, 0.225]
    )
])

# ===============================
# 5. Dataset Class (MULTI-CLASS)
# ===============================
class MangoLeafDataset(Dataset):
    def __init__(self, root_dir, transform=None):
        self.samples = []
        self.transform = transform

        self.class_names = sorted([
            d for d in os.listdir(root_dir)
            if os.path.isdir(os.path.join(root_dir, d))
        ])

        self.class_to_idx = {
            cls: idx for idx, cls in enumerate(self.class_names)
        }

        print("Class mapping:")
        for k, v in self.class_to_idx.items():
            print(f"{v}: {k}")

        for cls in self.class_names:
            cls_path = os.path.join(root_dir, cls)
            label = self.class_to_idx[cls]

            for root, _, files in os.walk(cls_path):
                for f in files:
                    if f.lower().endswith(('.jpg', '.png', '.jpeg')):
                        self.samples.append((os.path.join(root, f), label))

    def __len__(self):
        return len(self.samples)

    def __getitem__(self, idx):
        img_path, label = self.samples[idx]
        image = Image.open(img_path).convert("RGB")
        if self.transform:
            image = self.transform(image)
        return image, label

# ===============================
# 6. Load Dataset
# ===============================
dataset = MangoLeafDataset(DATASET_DIR, transform)
NUM_CLASSES = len(dataset.class_names)

print("\nTotal images:", len(dataset))
print("Number of classes:", NUM_CLASSES)

# ===============================
# 7. Train / Validation Split
# ===============================
train_size = int(0.8 * len(dataset))
val_size = len(dataset) - train_size

train_dataset, val_dataset = torch.utils.data.random_split(
    dataset, [train_size, val_size]
)

# ===============================
# 8. GitHub Balancing: WeightedRandomSampler
# ===============================
train_labels = [dataset.samples[i][1] for i in train_dataset.indices]
train_class_counts = Counter(train_labels)

train_class_weights = {
    cls: 1.0 / count for cls, count in train_class_counts.items()
}

train_sample_weights = [
    train_class_weights[label] for label in train_labels
]

train_sampler = WeightedRandomSampler(
    weights=train_sample_weights,
    num_samples=len(train_sample_weights),
    replacement=True
)

# ===============================
# 9. DataLoaders
# ===============================
train_loader = DataLoader(
    train_dataset,
    batch_size=BATCH_SIZE,
    sampler=train_sampler
)

val_loader = DataLoader(
    val_dataset,
    batch_size=BATCH_SIZE,
    shuffle=False
)

# ===============================
# 10. EfficientNet Model
# ===============================
model = create_model("tf_efficientnet_b3_ns", pretrained=True)
model.classifier = nn.Linear(model.classifier.in_features, NUM_CLASSES)

for p in model.parameters():
    p.requires_grad = False
for p in model.classifier.parameters():
    p.requires_grad = True

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)

# ===============================
# 11. Loss & Optimizer
# ===============================
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.classifier.parameters(), lr=LR)

# ===============================
# 12. Training (WITH PROGRESS BAR)
# ===============================
print("\nTraining started...")
for epoch in range(EPOCHS):
    model.train()
    correct, total = 0, 0
    running_loss = 0

    progress_bar = tqdm(train_loader, desc=f"Epoch {epoch+1}/{EPOCHS}")

    for images, labels in progress_bar:
        images, labels = images.to(device), labels.to(device)

        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()

        running_loss += loss.item()

        _, preds = torch.max(outputs, 1)
        correct += (preds == labels).sum().item()
        total += labels.size(0)

        progress_bar.set_postfix({
            "loss": f"{loss.item():.4f}",
            "acc": f"{correct/total:.4f}"
        })

    print(f"Epoch {epoch+1} Finished - Train Accuracy: {correct/total:.4f}")

# ===============================
# 13. Validation + Metrics
# ===============================
model.eval()
all_preds, all_labels = [], []
val_correct = 0
val_total = 0

with torch.no_grad():
    for images, labels in val_loader:
        images, labels = images.to(device), labels.to(device)
        outputs = model(images)
        _, preds = torch.max(outputs, 1)

        val_correct += (preds == labels).sum().item()
        val_total += labels.size(0)

        all_preds.extend(preds.cpu().numpy())
        all_labels.extend(labels.cpu().numpy())

print("\nValidation Accuracy:", val_correct / val_total)

print("\nConfusion Matrix:")
print(confusion_matrix(all_labels, all_preds))

print("\nClassification Report:")
print(classification_report(
    all_labels,
    all_preds,
    labels=list(range(NUM_CLASSES)),
    target_names=dataset.class_names
))

print("F1 Score (Macro):", f1_score(all_labels, all_preds, average="macro"))
print("F1 Score (Weighted):", f1_score(all_labels, all_preds, average="weighted"))

# ===============================
# 14. Save Trained Model
# ===============================
MODEL_SAVE_PATH = "/content/drive/MyDrive/Colab Notebooks/mango_leaf_model.pth"

torch.save({
    "model_state_dict": model.state_dict(),
    "class_names": dataset.class_names
}, MODEL_SAVE_PATH)

print("Model saved to:", MODEL_SAVE_PATH)

# ===============================
# 15. EXPORT TO ONNX (For Backend)
# ===============================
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
