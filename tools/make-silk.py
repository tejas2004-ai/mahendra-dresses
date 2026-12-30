"""Create the local woven silk texture used by the opening transition."""
from pathlib import Path
from PIL import Image
import math
import random

random.seed(12)
width, height = 512, 1024
image = Image.new('RGB', (width, height))
pixels = image.load()
for y in range(height):
    for x in range(width):
        fold = math.sin(x * .047 + math.sin(y * .009) * .7)
        sheen = math.sin(x * .019 + y * .003) ** 8
        weave = (3 if (x + y) % 3 == 0 else -2) + random.uniform(-2, 2)
        value = 15 * fold + 24 * sheen + weave
        if y < 32 or y > height - 33:
            line = 7 if y % 7 < 2 else 0
            rgb = (166 + value + line, 111 + value + line, 53 + value / 2)
        else:
            rgb = (92 + value, 18 + value * .36, 19 + value * .32)
        pixels[x, y] = tuple(max(0, min(255, int(c))) for c in rgb)
target = Path(__file__).resolve().parents[1] / 'assets' / 'brand' / 'silk.png'
image.save(target, optimize=True)
