# === PASTE THIS INTO A NEW CELL IN YOUR GOOGLE COLAB ===
# This will export your trained models to ONNX and download them to your computer.

import torch
from google.colab import files

def export_and_download(model, model_name):
    print(f"Exporting {model_name}...")
    model.eval()
    model.to('cpu')
    dummy_input = torch.randn(1, 3, 224, 224)
    onnx_path = f"{model_name}.onnx"
    
    torch.onnx.export(
        model, 
        dummy_input, 
        onnx_path, 
        export_params=True, 
        opset_version=11, 
        do_constant_folding=True,
        input_names=['input'], 
        output_names=['output']
    )
    
    print(f"Downloading {onnx_path}...")
    files.download(onnx_path)

# RUN THESE ONE BY ONE (uncomment the one you want to download)

# For Mango Model:
# export_and_download(model, "mango_model")

# For Rice Model:
# export_and_download(model, "rice_model")

# For Guava Model:
# export_and_download(model, "guava_model")
