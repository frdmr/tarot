"""Convert the selected unmodified artwork into web-ready card assets."""
import hashlib
import json
import sys
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent
sources = Path(sys.argv[1]).resolve()
manifest = json.loads((root / 'oracle-artwork-manifest.json').read_text(encoding='utf-8'))
missing = [r['sourceName'] for r in manifest if not (sources / r['sourceName']).is_file()]
if missing:
    raise SystemExit('Missing original artwork: ' + ', '.join(missing))
for row in manifest:
    source = sources / row['sourceName']
    target = root / row['assetPath']
    target.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(source) as original:
        image = ImageOps.grayscale(ImageOps.exif_transpose(original))
        image.thumbnail((720, 1200), Image.LANCZOS)
        image.save(target, 'WEBP', quality=80, method=6)
    with Image.open(target) as check:
        check.verify()
    print(row['id'], target.stat().st_size, hashlib.sha256(target.read_bytes()).hexdigest())

