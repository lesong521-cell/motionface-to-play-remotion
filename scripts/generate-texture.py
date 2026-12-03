"""Generate a deterministic, tileable grain texture for the 3D props."""
from pathlib import Path
from PIL import Image, ImageFilter
import numpy as np

OUT = Path(__file__).resolve().parents[1] / "public" / "textures" / "grain.png"
rng = np.random.default_rng(8128)
size = 256
noise = rng.normal(128, 34, (size, size)).clip(0, 255).astype(np.uint8)
image = Image.fromarray(noise, mode="L").filter(ImageFilter.GaussianBlur(0.28))
# A few larger, soft inclusions give the props a clay-like surface.
for _ in range(95):
    x, y = rng.integers(0, size, 2)
    r = int(rng.integers(1, 4))
    patch = rng.normal(128, 22, (r * 2 + 1, r * 2 + 1)).clip(0, 255).astype(np.uint8)
    tile = Image.fromarray(patch, mode="L").filter(ImageFilter.GaussianBlur(0.55))
    image.paste(tile, (int(x - r), int(y - r)))
image = image.convert("RGBA")
image.putalpha(255)
OUT.parent.mkdir(parents=True, exist_ok=True)
image.save(OUT, optimize=True)
print(f"Wrote {OUT}")
