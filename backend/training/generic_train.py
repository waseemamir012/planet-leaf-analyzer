import os
import sys
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader
from torchvision.datasets import ImageFolder
from timm import create_model
import torchvision.transforms as transforms

class FilteredImageFolder(ImageFolder):
    def __init__(self, root, transform=None, filter_fn=None, **kwargs):
        self.filter_fn = filter_fn
        super().__init__(root, transform=transform, **kwargs)

    def find_classes(self, directory):
        classes, class_to_idx = super().find_classes(directory)
        if self.filter_fn:
            classes = [c for c in classes if self.filter_fn(c)]
            classes.sort()
            class_to_idx = {cls_name: i for i, cls_name in enumerate(classes)}
        return classes, class_to_idx

def train_model(dataset_path, model_path_prefix, model_name="tf_efficientnet_b0_ns", epochs=10, filter_fn=None):
    print(f"=== Starting Training for {dataset_path} ===")
    
    train_transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.RandomHorizontalFlip(),
        transforms.RandomVerticalFlip(),
        transforms.RandomRotation(15),
        transforms.ColorJitter(brightness=0.1, contrast=0.1, saturation=0.1),
        transforms.ToTensor(),
        transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
    ])
    
    val_transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
    ])
    
    # We load the dataset twice to apply separate train and validation transforms
    full_dataset_train = FilteredImageFolder(dataset_path, transform=train_transform, filter_fn=filter_fn)
    full_dataset_val = FilteredImageFolder(dataset_path, transform=val_transform, filter_fn=filter_fn)
    
    num_classes = len(full_dataset_train.classes)
    print(f"[*] Found {num_classes} classes: {full_dataset_train.classes}")
    
    num_samples = len(full_dataset_train)
    indices = list(range(num_samples))
    import random
    random.seed(42)
    random.shuffle(indices)
    split = int(0.8 * num_samples)
    train_indices = indices[:split]
    val_indices = indices[split:]
    
    train_dataset = torch.utils.data.Subset(full_dataset_train, train_indices)
    val_dataset = torch.utils.data.Subset(full_dataset_val, val_indices)
    
    model = create_model(model_name, pretrained=True, num_classes=num_classes)
    
    # Enable grad for all parameters for full model fine-tuning
    for p in model.parameters():
        p.requires_grad = True
        
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    model.to(device)
    print(f"[*] Training on {device}")
    
    # Separate parameters for differential learning rates
    backbone_params = []
    classifier_params = []
    for name, param in model.named_parameters():
        if any(cls_key in name for cls_key in ['classifier', 'fc', 'head']):
            classifier_params.append(param)
        else:
            backbone_params.append(param)
            
    optimizer = optim.AdamW([
        {'params': backbone_params, 'lr': 1e-5},
        {'params': classifier_params, 'lr': 1e-4}
    ], weight_decay=1e-2)
    
    criterion = nn.CrossEntropyLoss()
    scheduler = optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=epochs)
    
    train_loader = DataLoader(train_dataset, batch_size=16, shuffle=True, num_workers=0)
    val_loader = DataLoader(val_dataset, batch_size=16, shuffle=False, num_workers=0)
    
    use_amp = device.type == 'cuda'
    scaler = torch.cuda.amp.GradScaler(enabled=use_amp)
    
    best_val_acc = 0.0
    best_model_state = None
    
    for epoch in range(epochs):
        model.train()
        correct, total = 0, 0
        running_loss = 0.0
        for images, labels in train_loader:
            images, labels = images.to(device), labels.to(device)
            optimizer.zero_grad()
            
            with torch.cuda.amp.autocast(enabled=use_amp):
                outputs = model(images)
                loss = criterion(outputs, labels)
                
            scaler.scale(loss).backward()
            scaler.step(optimizer)
            scaler.update()
            
            running_loss += loss.item()
            _, preds = torch.max(outputs, 1)
            correct += (preds == labels).sum().item()
            total += labels.size(0)
            
        train_loss = running_loss / len(train_loader)
        train_acc = correct / total
        
        # Validation
        model.eval()
        val_correct, val_total = 0, 0
        val_loss = 0.0
        with torch.no_grad():
            for images, labels in val_loader:
                images, labels = images.to(device), labels.to(device)
                with torch.cuda.amp.autocast(enabled=use_amp):
                    outputs = model(images)
                    loss = criterion(outputs, labels)
                val_loss += loss.item()
                _, p = torch.max(outputs, 1)
                val_correct += (p == labels).sum().item()
                val_total += labels.size(0)
                
        val_acc = val_correct / val_total
        val_epoch_loss = val_loss / len(val_loader)
        
        scheduler.step()
        
        print(f"[*] Epoch {epoch+1}/{epochs} - Loss: {train_loss:.4f} - Train Acc: {train_acc:.4f} - Val Loss: {val_epoch_loss:.4f} - Val Acc: {val_acc:.4f}")
        
        if val_acc > best_val_acc:
            best_val_acc = val_acc
            best_model_state = {k: v.cpu().clone() for k, v in model.state_dict().items()}
            print(f"[*] Saved new best model state with Val Acc: {best_val_acc:.4f}")
            
    # Restore the best model weights
    if best_model_state is not None:
        model.load_state_dict(best_model_state)
        print(f"[*] Loaded best model weights from epoch with validation accuracy: {best_val_acc:.4f}")
        
    pth_path = f"{model_path_prefix}_model.pth"
    onnx_path = f"{model_path_prefix}_model.onnx"
    
    torch.save({
        "model_state_dict": model.state_dict(),
        "class_names": full_dataset_train.classes
    }, pth_path)
    
    model.eval()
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
        print("Usage: python generic_train.py [guava|mango|rice|tomato|all] [epochs]")
        sys.exit(1)
        
    target = sys.argv[1].lower()
    epochs = 10
    if len(sys.argv) >= 3:
        try:
            epochs = int(sys.argv[2])
        except ValueError:
            print(f"Invalid epochs argument: {sys.argv[2]}. Using default 10.")
            
    base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    dataset_dir = os.path.abspath(os.path.join(base, "../Dataset"))
    
    if target == "guava":
        train_model(os.path.join(dataset_dir, "Guava"), os.path.join(base, "guava"), "tf_efficientnet_b3_ns", epochs=epochs)
    elif target == "mango":
        train_model(os.path.join(dataset_dir, "Mango", "MangoLeafBD Dataset"), os.path.join(base, "mango"), "tf_efficientnet_b3_ns", epochs=epochs)
    elif target == "rice":
        train_model(os.path.join(dataset_dir, "Rice"), os.path.join(base, "rice"), "tf_efficientnet_b0_ns", epochs=epochs)
    elif target == "tomato":
        train_model(os.path.join(dataset_dir, "Tomato"), os.path.join(base, "tomato"), "tf_efficientnet_b0_ns", epochs=epochs, filter_fn=lambda c: c.startswith("Tomato"))
    elif target == "all":
        print("=== TRAINING ALL MODELS ===")
        train_model(os.path.join(dataset_dir, "Guava"), os.path.join(base, "guava"), "tf_efficientnet_b3_ns", epochs=epochs)
        train_model(os.path.join(dataset_dir, "Mango", "MangoLeafBD Dataset"), os.path.join(base, "mango"), "tf_efficientnet_b3_ns", epochs=epochs)
        train_model(os.path.join(dataset_dir, "Rice"), os.path.join(base, "rice"), "tf_efficientnet_b0_ns", epochs=epochs)
        train_model(os.path.join(dataset_dir, "Tomato"), os.path.join(base, "tomato"), "tf_efficientnet_b0_ns", epochs=epochs, filter_fn=lambda c: c.startswith("Tomato"))
    else:
        print(f"Unknown target: {target}")
