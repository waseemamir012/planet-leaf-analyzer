import os
import sys
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader
from torchvision.datasets import ImageFolder
from timm import create_model
import torchvision.transforms as transforms

def train_model(dataset_path, model_path_prefix, model_name="tf_efficientnet_b0_ns", epochs=5):
    print(f"=== Starting Training for {dataset_path} ===")
    
    transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.RandomHorizontalFlip(),
        transforms.ToTensor(),
        transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
    ])
    
    dataset = ImageFolder(dataset_path, transform=transform)
    num_classes = len(dataset.classes)
    print(f"[*] Found {num_classes} classes: {dataset.classes}")
    
    train_size = int(0.8 * len(dataset))
    val_size = len(dataset) - train_size
    train_dataset, val_dataset = torch.utils.data.random_split(dataset, [train_size, val_size])
    
    model = create_model(model_name, pretrained=True, num_classes=num_classes)
    for p in model.parameters(): p.requires_grad = False
    for p in model.classifier.parameters(): p.requires_grad = True
    
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    model.to(device)
    print(f"[*] Training on {device}")
    
    optimizer = optim.Adam(model.classifier.parameters(), lr=1e-4)
    criterion = nn.CrossEntropyLoss()
    
    train_loader = DataLoader(train_dataset, batch_size=16, shuffle=True)
    val_loader = DataLoader(val_dataset, batch_size=16, shuffle=False)
    
    for epoch in range(epochs):
        model.train()
        correct, total = 0, 0
        running_loss = 0.0
        for images, labels in train_loader:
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
            
        print(f"[*] Epoch {epoch+1}/{epochs} - Loss: {running_loss/len(train_loader):.4f} - Train Acc: {correct/total:.4f}")
        
    model.eval()
    correct, total = 0, 0
    with torch.no_grad():
        for images, labels in val_loader:
            images, labels = images.to(device), labels.to(device)
            outputs = model(images)
            _, p = torch.max(outputs, 1)
            correct += (p == labels).sum().item()
            total += labels.size(0)
    print(f"[*] Validation Acc: {correct/total:.4f}")
    
    pth_path = f"{model_path_prefix}_model.pth"
    onnx_path = f"{model_path_prefix}_model.onnx"
    
    torch.save({
        "model_state_dict": model.state_dict(),
        "class_names": dataset.classes
    }, pth_path)
    
    dummy_input = torch.randn(1, 3, 224, 224).to(device)
    torch.onnx.export(
        model, dummy_input, onnx_path, export_params=True,
        opset_version=12, do_constant_folding=True,
        input_names=['input'], output_names=['output'],
        dynamic_axes={'input': {0: 'batch_size'}, 'output': {0: 'batch_size'}}
    )
    print(f"[*] Saved {pth_path} and {onnx_path}\n")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python generic_train.py [guava|mango|rice|tomato]")
        sys.exit(1)
        
    target = sys.argv[1].lower()
    base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    dataset_dir = os.path.abspath(os.path.join(base, "../../Dataset"))
    
    if target == "guava":
        train_model(os.path.join(dataset_dir, "Guava"), os.path.join(base, "guava"), "tf_efficientnet_b3_ns")
    elif target == "mango":
        train_model(os.path.join(dataset_dir, "Mango", "MangoLeafBD Dataset"), os.path.join(base, "mango"), "tf_efficientnet_b3_ns")
    elif target == "rice":
        train_model(os.path.join(dataset_dir, "Rice"), os.path.join(base, "rice"), "tf_efficientnet_b0_ns")
    elif target == "tomato":
        train_model(os.path.join(dataset_dir, "Tomato"), os.path.join(base, "tomato"), "tf_efficientnet_b0_ns")
    else:
        print(f"Unknown target: {target}")
