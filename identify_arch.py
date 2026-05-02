import torch

def find_architecture(pth_path):
    checkpoint = torch.load(pth_path, map_location='cpu')
    state_dict = checkpoint.get('model_state_dict', checkpoint)
    
    # Check layer names to identify model
    keys = list(state_dict.keys())
    
    if any('blocks.0.0.conv_dw.weight' in k for k in keys):
        print(f"{pth_path}: Likely EfficientNet")
        # Check depth
        max_block = 0
        for k in keys:
            if 'blocks.' in k:
                try:
                    parts = k.split('.')
                    block_idx = int(parts[1])
                    if block_idx > max_block:
                        max_block = block_idx
                except:
                    pass
        print(f"Max block index: {max_block}")
        # B0 max block is 6
        # B3 max block is 6 as well but different repeat counts
        
    elif any('layer1.0.conv1.weight' in k for k in keys):
        print(f"{pth_path}: Likely ResNet")
        
    # Check parameter count
    total_params = sum(p.numel() for p in state_dict.values())
    print(f"Total params: {total_params / 1e6:.2f}M")

find_architecture("backend/citrus_leaf_model.pth")
find_architecture("backend/tomato_leaf_model.pth")
find_architecture("backend/mango_leaf_model.pth")
