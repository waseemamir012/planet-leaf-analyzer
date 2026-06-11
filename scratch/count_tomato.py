import os

base_dir = r"c:\Users\compu\Desktop\planet leaf analuzer\Dataset\Tomato"
folders = sorted([d for d in os.listdir(base_dir) if os.path.isdir(os.path.join(base_dir, d))])

for f in folders:
    path = os.path.join(base_dir, f)
    count = len([n for n in os.listdir(path) if n.lower().endswith(('.jpg','.jpeg','.png'))])
    print(f"{f}: {count}")
