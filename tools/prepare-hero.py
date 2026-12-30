"""Create wide, locally hosted hero compositions from credited stock photos.

Run after downloading the Pexels originals into the temporary folder or use
the existing catalog photos where applicable.
"""
from pathlib import Path
from PIL import Image, ImageOps, ImageFilter, ImageEnhance, ImageDraw
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
TEMP = Path(tempfile.gettempdir()) / 'mahendra-hero-photos'
TEMP.mkdir(exist_ok=True)
OUT = ROOT / 'assets' / 'hero'
OUT.mkdir(parents=True, exist_ok=True)
SOURCES = [
    ('heritage', 27139278, None),
    ('ethnic', 28512787, ROOT / 'assets/demo/kurti.jpg'),
    ('festive', 36951184, None),
]

def source_file(photo_id, local):
    if local:
        return local
    file = TEMP / f'{photo_id}.jpg'
    if not file.exists():
        url = f'https://images.pexels.com/photos/{photo_id}/pexels-photo-{photo_id}.jpeg'
        subprocess.run(['curl.exe', '-fLsS', '--retry', '4', '--retry-all-errors', '-o', str(file), url], check=True)
    return file

def compose(name, photo_id, local):
    with Image.open(source_file(photo_id, local)) as raw:
        photo = ImageOps.exif_transpose(raw).convert('RGB')
    size = (1920, 1080)
    # The blurred background fills the frame behind the full height portrait.
    background = ImageOps.fit(photo, size, centering=(.5, .4)).filter(ImageFilter.GaussianBlur(75))
    background = ImageEnhance.Brightness(background).enhance(.55)
    foreground = ImageOps.contain(photo, (1050, 1080), Image.Resampling.LANCZOS)
    x, y = size[0] - foreground.width, (size[1] - foreground.height) // 2
    mask = Image.new('L', foreground.size, 255)
    fade = Image.new('L', (min(160, foreground.width), foreground.height))
    draw = ImageDraw.Draw(fade)
    for col in range(fade.width):
        draw.line((col, 0, col, fade.height), fill=int(255 * col / fade.width))
    mask.paste(fade, (0, 0))
    background.paste(foreground, (x, y), mask)
    shade = Image.new('RGBA', size)
    draw = ImageDraw.Draw(shade)
    for col in range(size[0]):
        alpha = int(245 * max(0, 1 - col / (size[0] * .66)) ** .8)
        draw.line((col, 0, col, size[1]), fill=(36, 19, 15, alpha))
    result = Image.alpha_composite(background.convert('RGBA'), shade).convert('RGB')
    result.save(OUT / f'{name}.jpg', quality=89, optimize=True, progressive=True)
    mobile = ImageOps.contain(photo, (1100, 1600), Image.Resampling.LANCZOS)
    mobile.save(OUT / f'{name}-mobile.jpg', quality=87, optimize=True, progressive=True)

if __name__ == '__main__':
    for source in SOURCES:
        compose(*source)
