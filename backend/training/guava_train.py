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

# NOTE: This path is specific to Google Colab.
# Local Path (Windows)
# BASE_DIR = r"C:\Users\compu\Documents\guava"

# Colab Path
BASE_DIR = "/content/drive/MyDrive/Colab Notebooks/guava"

BATCH_SIZE = 16
LR = 1e-4
EPOCHS = 5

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

class GuavaLeafDataset(Dataset):
    def __init__(self, base_dir, transform=None):
        self.samples = []
        self.transform = transform
        self.class_names = [
            "Disease Free", "Phytopthora", "Red Rust", "Scab", "Stylar and Root"
        ]
        self.class_to_idx = {name: i for i, name in enumerate(self.class_names)}

        # Discover all relevant top-level folders (Original or Augmented)
        dataset_folders = [
            d for d in os.listdir(base_dir)
            if "Original" in d or "Augmented" in d
        ]
        
        if not dataset_folders:
            # Fallback: if no folders have "Original" or "Augmented" in name, 
            # assume the base_dir contains the class folders directly
            dataset_folders = ["."]
            print("No 'Original' or 'Augmented' folder found. Searching base directory directly.")
        else:
            print(f"Found dataset folders: {dataset_folders}")

        # Map dataset folder names to our internal mandatory labels
        folder_map = {
            "disease free": "Disease Free",
            "healthy": "Disease Free",
            "phytopthora": "Phytopthora",
            "red rust": "Red Rust",
            "red_rust": "Red Rust",
            "scab": "Scab",
            "stylar and root": "Stylar and Root",
            "styler and root": "Stylar and Root",
            "stylar_and_root": "Stylar and Root",
            "styler_and_root": "Stylar and Root"
        }

        for folder in dataset_folders:
            folder_path = os.path.join(base_dir, folder)
            if not os.path.isdir(folder_path): continue
            
            # Look at every subfolder as a potential class
            for sub in os.listdir(folder_path):
                class_path = os.path.join(folder_path, sub)
                if not os.path.isdir(class_path): continue
                
                # Check if this subfolder matches one of our targets (case-insensitive)
                matched_label_name = None
                sub_clean = sub.lower().strip()
                
                # Direct match in map
                if sub_clean in folder_map:
                    matched_label_name = folder_map[sub_clean]
                # Partial match in mandatory list
                else:
                    for target in self.class_names:
                        if target.lower() in sub_clean:
                            matched_label_name = target
                            break
                
                if matched_label_name:
                    label_idx = self.class_to_idx[matched_label_name]
                    print(f"Loading '{sub}' as '{matched_label_name}' (Index {label_idx})")
                    
                    for root, _, files in os.walk(class_path):
                        for f in files:
                            if f.lower().endswith(('.jpg', '.png', '.jpeg')):
                                self.samples.append((os.path.join(root, f), label_idx))
                else:
                    print(f"Ignoring unrecognized folder: {sub}")

    def __len__(self):
        return len(self.samples)

    def __getitem__(self, idx):
        img_path, label = self.samples[idx]
        image = Image.open(img_path).convert("RGB")
        if self.transform:
            image = self.transform(image)
        return image, label

dataset = GuavaLeafDataset(BASE_DIR, transform)
NUM_CLASSES = len(dataset.class_names)

print("\nTotal images:", len(dataset))
print("Number of classes:", NUM_CLASSES)

if NUM_CLASSES <= 1:
    raise ValueError("ERROR: Dataset must have more than one disease class")

train_size = int(0.8 * len(dataset))
val_size = len(dataset) - train_size

train_dataset, val_dataset = torch.utils.data.random_split(
    dataset, [train_size, val_size]
)

train_labels = [dataset.samples[i][1] for i in train_dataset.indices]
class_counts = Counter(train_labels)

class_weights = {cls: 1.0 / count for cls, count in class_counts.items()}
sample_weights = [class_weights[label] for label in train_labels]

train_sampler = WeightedRandomSampler(
    weights=sample_weights,
    num_samples=len(sample_weights),
    replacement=True
)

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

model = create_model("tf_efficientnet_b3_ns", pretrained=True)
model.classifier = nn.Linear(model.classifier.in_features, NUM_CLASSES)

for p in model.parameters():
    p.requires_grad = False
for p in model.classifier.parameters():
    p.requires_grad = True

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)

criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.classifier.parameters(), lr=LR)

print("\nTraining started...")
for epoch in range(EPOCHS):
    model.train()
    correct, total = 0, 0

    progress_bar = tqdm(train_loader, desc=f"Epoch {epoch+1}/{EPOCHS}")

    for images, labels in progress_bar:
        images, labels = images.to(device), labels.to(device)

        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()

        _, preds = torch.max(outputs, 1)
        correct += (preds == labels).sum().item()
        total += labels.size(0)

        progress_bar.set_postfix({
            "loss": f"{loss.item():.4f}",
            "acc": f"{correct/total:.4f}"
        })

model.eval()
all_preds, all_labels = [], []

with torch.no_grad():
    for images, labels in val_loader:
        images, labels = images.to(device), labels.to(device)
        outputs = model(images)
        _, preds = torch.max(outputs, 1)

        all_preds.extend(preds.cpu().numpy())
        all_labels.extend(labels.cpu().numpy())

print("\nConfusion Matrix:")
print(confusion_matrix(all_labels, all_preds))

print("\nClassification Report:")
print(classification_report(
    all_labels,
    all_preds,
    labels=list(range(NUM_CLASSES)), # Added labels parameter
    target_names=dataset.class_names
))

print("F1 Score (Macro):", f1_score(all_labels, all_preds, average="macro"))
print("F1 Score (Weighted):", f1_score(all_labels, all_preds, average="weighted"))

# ===============================
# 14. SAVE TRAINED MODEL (IMPORTANT)
# ===============================
MODEL_SAVE_PATH = "/content/drive/MyDrive/Colab Notebooks/guava/kura_guava_model.pth"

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
