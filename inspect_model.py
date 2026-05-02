import torch

def inspect_checkpoint(pth_path):
    print(f"Inspecting {pth_path}...")
    checkpoint = torch.load(pth_path, map_location='cpu')
    state_dict = checkpoint.get('model_state_dict', checkpoint)
    
    # Print some keys to see the architecture
    keys = list(state_dict.keys())
    print("Keys sample:", keys[-10:])
    
    if 'classifier.bias' in state_dict:
        print(f"Found 'classifier.bias' with shape: {state_dict['classifier.bias'].shape}")
    elif 'head.bias' in state_dict:
        print(f"Found 'head.bias' with shape: {state_dict['head.bias'].shape}")
    elif 'fc.bias' in state_dict:
        print(f"Found 'fc.bias' with shape: {state_dict['fc.bias'].shape}")
    else:
        print("Could not find a standard classifier bias key.")

inspect_checkpoint("backend/citrus_leaf_model.pth")
inspect_checkpoint("backend/tomato_leaf_model.pth")
