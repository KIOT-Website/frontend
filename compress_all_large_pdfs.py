import os
import io
import fitz
from PIL import Image

base_dir = r'src/assets/Curriculum Syllabus'

pdf_files = []
for root, dirs, files in os.walk(base_dir):
    for f in files:
        if f.lower().endswith('.pdf'):
            full_path = os.path.join(root, f)
            sz_mb = os.path.getsize(full_path) / (1024 * 1024)
            if sz_mb > 50.0:  # Target any large PDF over 50MB
                pdf_files.append((full_path, sz_mb))

print(f"Found {len(pdf_files)} PDFs over 50MB to compress:")
for p, s in pdf_files:
    print(f"  {s:6.2f} MB : {p}")

for full_path, orig_mb in pdf_files:
    print(f"\nProcessing: {full_path} ({orig_mb:.2f} MB)...", flush=True)
    temp_path = full_path + ".compressed.tmp"
    
    try:
        doc = fitz.open(full_path)
        xrefs_seen = set()
        
        for pno in range(len(doc)):
            page = doc[pno]
            for img in page.get_images():
                xref = img[0]
                if xref in xrefs_seen:
                    continue
                xrefs_seen.add(xref)
                
                try:
                    base = doc.extract_image(xref)
                    img_bytes = base['image']
                    im = Image.open(io.BytesIO(img_bytes))
                    if im.mode in ('RGBA', 'P', 'LA'):
                        im = im.convert('RGB')
                    
                    max_dim = 1600
                    if max(im.size) > max_dim:
                        scale = max_dim / max(im.size)
                        new_w = int(im.width * scale)
                        new_h = int(im.height * scale)
                        im = im.resize((new_w, new_h), Image.Resampling.LANCZOS)
                    
                    out_buf = io.BytesIO()
                    im.save(out_buf, format='JPEG', quality=70, optimize=True)
                    doc.update_stream(xref, out_buf.getvalue())
                except Exception as img_err:
                    pass
        
        doc.save(temp_path, garbage=4, deflate=True)
        doc.close()
        
        new_mb = os.path.getsize(temp_path) / (1024 * 1024)
        print(f"  Result: {orig_mb:.2f} MB -> {new_mb:.2f} MB", flush=True)
        
        if new_mb < orig_mb:
            os.replace(temp_path, full_path)
            print(f"  Updated: {full_path}", flush=True)
        else:
            if os.path.exists(temp_path):
                os.remove(temp_path)
            print(f"  Kept original as compressed was not smaller", flush=True)
            
    except Exception as e:
        print(f"  Error processing {full_path}: {e}", flush=True)
        if os.path.exists(temp_path):
            os.remove(temp_path)

print("\nAll compression completed!", flush=True)
