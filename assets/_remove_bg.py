"""One-shot helper: remove the white background from hero-3d.png and overwrite it.

Usage:
    python assets/_remove_bg.py

Requires: rembg, pillow
"""
from pathlib import Path
from rembg import remove
from PIL import Image
import io

here = Path(__file__).parent
src = here / "hero-3d.png"
dst = here / "hero-3d.png"

print(f"Reading: {src}")
with src.open("rb") as f:
    data = f.read()

print("Removing background... (first run downloads the U2Net model, ~170MB)")
out_bytes = remove(data)

img = Image.open(io.BytesIO(out_bytes)).convert("RGBA")
img.save(dst, format="PNG", optimize=True)
print(f"Saved transparent PNG: {dst}  ({dst.stat().st_size/1024:.0f} KB)")
