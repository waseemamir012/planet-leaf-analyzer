import torch
import os

models = [
    'backend/citrus_leaf_model.pth',
    'backend/kura_guava_model.pth',
    'backend/mango_leaf_model.pth',
    'backend/rice_leaf_model.pth',
    'backend/tomato_leaf_model.pth'
]

for m in models:
    if os.path.exists(m):
        try:
            checkpoint = torch.load(m, map_location='cpu')
            sd = checkpoint.get('model_state_dict', checkpoint)
            
            # Find bias key
            bias_key = None
            for k in ['classifier.bias', 'head.bias', 'fc.bias']:
                if k in sd:
                    bias_key = k
                    break
            
            if bias_key:
                num_classes = sd[bias_key].shape[0]
                class_names = checkpoint.get('class_names', 'Unknown')
                print(f"{m}: Classes={num_classes}, Names={class_names}")
            else:
                print(f"{m}: Could not find bias key")
        except Exception as e:
            print(f"{m}: Error {e}")
    else:
        print(f"{m}: Not found")
