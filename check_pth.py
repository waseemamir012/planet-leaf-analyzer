import torch
import os

def check_classes(pth_path):
    if not os.path.exists(pth_path):
        print(f"File not found: {pth_path}")
        return
    checkpoint = torch.load(pth_path, map_location='cpu')
    if 'class_names' in checkpoint:
        print(f"{pth_path}: {checkpoint['class_names']}")
    else:
        print(f"{pth_path}: No class_names found.")

check_classes("backend/citrus_leaf_model.pth")
check_classes("backend/tomato_leaf_model.pth")
