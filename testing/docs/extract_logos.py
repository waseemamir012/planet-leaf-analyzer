import fitz  # PyMuPDF
import os

# Create directory for logos
logos_dir = "d:/planet leaf analuzer/testing/docs/logos"
os.makedirs(logos_dir, exist_ok=True)

# Load the guidelines PDF
pdf_path = "d:/planet leaf analuzer/SE Graduation Project Guidelines Student.pdf"
doc = fitz.open(pdf_path)

# Extract images from page 0 (first page)
page = doc[0]
image_list = page.get_images(full=True)

print(f"Found {len(image_list)} images on Page 1.")

for img_idx, img_info in enumerate(image_list):
    xref = img_info[0]
    base_image = doc.extract_image(xref)
    image_bytes = base_image["image"]
    image_ext = base_image["ext"]
    
    out_name = f"logo_{img_idx + 1}.{image_ext}"
    out_path = os.path.join(logos_dir, out_name)
    
    with open(out_path, "wb") as f:
        f.write(image_bytes)
        
    print(f"Extracted image {img_idx + 1} to {out_path}")

doc.close()
