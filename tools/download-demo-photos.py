"""Download the credited Pexels demo photos and optimize them locally."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import subprocess
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'assets' / 'demo'
PHOTOS = {
    'boutique': 5490970, 'saree': 31302931, 'saree-silk': 33718198,
    'kurti': 28512787, 'salwar': 20690506, 'kurta': 34423743,
    'shirt': 9604185, 'mens-casual': 19895835, 'tee': 31908708,
    'dress': 16283392, 'summer-dress': 14090498,
    'kids-dress': 18721719, 'kids-floral': 16244475, 'fabrics': 581087,
    'denim': 17139455, 'boys-shirt': 9665211,
    'red-edit': 8751522, 'pink-edit': 13039857,
    'black-edit': 19749862, 'neutral-edit': 31679362,
}

def download(item):
    name, photo_id = item
    if (DEST / (name + '.jpg')).exists():
        return name
    raw = DEST / (name + '.tmp')
    url = f'https://images.pexels.com/photos/{photo_id}/pexels-photo-{photo_id}.jpeg'
    subprocess.run(['curl.exe', '-fLsS', '--retry', '3', '--max-time', '90', '-o', str(raw), url], check=True)
    with Image.open(raw) as source:
        image = ImageOps.exif_transpose(source).convert('RGB')
        image.thumbnail((2000, 2000) if name == 'boutique' else (1000, 1300))
        image.save(DEST / (name + '.jpg'), quality=86, optimize=True)
    raw.unlink()
    return name

if __name__ == '__main__':
    DEST.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=6) as pool:
        for name in pool.map(download, PHOTOS.items()):
            print(name, flush=True)
    credits = ['# Demo photo credits', '', 'Stock photos from Pexels, used under the Pexels license.', 'https://www.pexels.com/license/', '']
    credits += [f'- {name}: https://www.pexels.com/photo/{photo_id}/' for name, photo_id in PHOTOS.items()]
    credits += ['', 'Hero photographs, composed into wide images for the storefront', '',
                '- Heritage sarees: https://www.pexels.com/photo/27139278/',
                '- Everyday kurtis: https://www.pexels.com/photo/28512787/',
                '- Festive sarees: https://www.pexels.com/photo/36951184/']
    (DEST / 'CREDITS.md').write_text('\n'.join(credits) + '\n', encoding='utf-8')
