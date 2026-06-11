import os

def get_classes(path):
    if not os.path.exists(path):
        return []
    # This is exactly how torchvision.datasets.ImageFolder works:
    # It finds all directories and sorts them alphabetically.
    classes = [d for d in os.listdir(path) if os.path.isdir(os.path.join(path, d))]
    classes.sort()
    return classes

base_dir = r"c:\Users\compu\Desktop\planet leaf analuzer\Dataset"
plants = ['Rice', 'Guava', 'Mango', 'Tomato']

for plant in plants:
    path = os.path.join(base_dir, plant)
    print(f"{plant}: {get_classes(path)}")
