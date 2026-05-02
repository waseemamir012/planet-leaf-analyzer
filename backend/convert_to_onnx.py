import torch
import torch.nn as nn
from timm import create_model

def convert_model(pth_path, onnx_path, model_name):
    print(f"Converting {pth_path} to {onnx_path}...")
    
    # Load checkpoint
    checkpoint = torch.load(pth_path, map_location='cpu')
    
    # Detect num_classes
    if 'class_names' in checkpoint:
        class_names = checkpoint['class_names']
        num_classes = len(class_names)
        print(f"Detected {num_classes} classes: {class_names}")
    else:
        # Fallback: look at the weight shape of the classifier
        state_dict = checkpoint.get('model_state_dict', checkpoint)
        num_classes = state_dict['classifier.bias'].shape[0]
        print(f"Detected {num_classes} classes from weight shape.")
    
    # Load model architecture
    model = create_model(model_name, pretrained=False, num_classes=num_classes)
    
    # Load weights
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
    return class_names if 'class_names' in checkpoint else None

if __name__ == "__main__":
    # Guava conversion
    try:
        guava_classes = convert_model(
            "kura_guava_model.pth", 
            "guava_model.onnx", 
            "tf_efficientnet_b3_ns"
        )
        if guava_classes:
            print(f"GUAVA_CLASSES={guava_classes}")
    except Exception as e:
        print(f"Failed Guava: {e}")

    # Mango conversion
    try:
        mango_classes = convert_model(
            "mango_leaf_model.pth", 
            "mango_model.onnx", 
            "tf_efficientnet_b3_ns"
        )
        if mango_classes:
            print(f"MANGO_CLASSES={mango_classes}")
    except Exception as e:
        print(f"Failed Mango: {e}")

    # Citrus conversion
    try:
        citrus_classes = convert_model(
            "citrus_leaf_model.pth", 
            "citrus_model.onnx", 
            "tf_efficientnet_b0_ns"
        )
        if citrus_classes:
            print(f"CITRUS_CLASSES={citrus_classes}")
    except Exception as e:
        print(f"Failed Citrus: {e}")

    # Tomato conversion
    try:
        tomato_classes = convert_model(
            "tomato_leaf_model.pth", 
            "tomato_model.onnx", 
            "tf_efficientnet_b0_ns"
        )
        if tomato_classes:
            print(f"TOMATO_CLASSES={tomato_classes}")
    except Exception as e:
        print(f"Failed Tomato: {e}")

    # Rice conversion
    try:
        rice_classes = convert_model(
            "rice_leaf_model.pth", 
            "rice_model.onnx", 
            "tf_efficientnet_b0_ns"
        )
        if rice_classes:
            print(f"RICE_CLASSES={rice_classes}")
    except Exception as e:
        print(f"Failed Rice: {e}")
