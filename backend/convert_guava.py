import torch
import torch.nn as nn
from timm import create_model

def convert_model(pth_path, onnx_path, model_name, num_classes):
    print(f"Converting {pth_path} to {onnx_path}...")
    
    # Load model architecture
    model = create_model(model_name, pretrained=False)
    model.classifier = nn.Linear(model.classifier.in_features, num_classes)
    
    # Load weights
    checkpoint = torch.load(pth_path, map_location='cpu')
    if 'model_state_dict' in checkpoint:
        model.load_state_dict(checkpoint['model_state_dict'])
    else:
        model.load_state_dict(checkpoint)
    
    model.eval()
    
    # Export to ONNX
    dummy_input = torch.randn(1, 3, 224, 224)
    torch.onnx.export(
        model,
        dummy_input,
        onnx_path,
        export_params=True,
        opset_version=12,
        do_constant_folding=True,
        input_names=['input'],
        output_names=['output'],
        dynamic_axes={'input': {0: 'batch_size'}, 'output': {0: 'batch_size'}}
    )
    print(f"Successfully exported to {onnx_path}")

if __name__ == "__main__":
    convert_model(
        "kura_guava_model.pth", 
        "guava_model.onnx", 
        "tf_efficientnet_b3_ns", 
        5
    )
