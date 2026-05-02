import torch
import json

def get_classes(pth_path):
    checkpoint = torch.load(pth_path, map_location='cpu')
    return checkpoint.get('class_names', [])

info = {
    "citrus": get_classes("backend/citrus_leaf_model.pth"),
    "tomato": get_classes("backend/tomato_leaf_model.pth")
}

with open("model_info.json", "w") as f:
    json.dump(info, f, indent=4)

print("Classes extracted to model_info.json")
