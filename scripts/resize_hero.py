#!/usr/bin/env python3
"""
Resize and convert a source image to WebP for use as the hero image.

Usage:
  python3 scripts/resize_hero.py /path/to/source.jpg --output ../hero.webp --max-width 2000 --backup

The script saves the output at the given path (default: ./hero.webp).
It will keep aspect ratio and avoid upscaling.
"""
import argparse
import os
import sys

try:
    from PIL import Image
except Exception:
    print("Pillow is not installed. Install with: pip3 install --user pillow")
    sys.exit(2)


def resize_and_save(src_path, out_path, max_width, quality=80):
    with Image.open(src_path) as im:
        w, h = im.size
        if w > max_width:
            new_h = int(max_width * h / w)
            im = im.resize((max_width, new_h), Image.LANCZOS)
            print(f"Resized: {w}x{h} -> {max_width}x{new_h}")
        else:
            print(f"Source size {w}x{h} is within limit; no resize.")

        # Ensure output dir exists
        os.makedirs(os.path.dirname(os.path.abspath(out_path)) or '.', exist_ok=True)

        # Save as WebP
        try:
            im.save(out_path, 'WEBP', quality=quality, method=6)
            print(f"Saved WebP: {out_path} (q={quality})")
        except Exception as e:
            print("Failed to save WebP:", e)
            raise


def main():
    p = argparse.ArgumentParser()
    p.add_argument('src', help='Source image path (jpg/png)')
    p.add_argument('--output', '-o', default='hero.webp', help='Output path (default: hero.webp)')
    p.add_argument('--max-width', '-w', default=2000, type=int, help='Maximum width in px')
    p.add_argument('--quality', '-q', default=80, type=int, help='WebP quality (0-100)')
    p.add_argument('--backup', action='store_true', help='Backup existing hero.png to hero.png.bak and keep hero.webp alongside')
    args = p.parse_args()

    src = args.src
    out = args.output

    if not os.path.isfile(src):
        print('Source file not found:', src)
        sys.exit(2)

    # If backup requested and hero.png exists, make a backup
    if args.backup:
        hero_png = os.path.join(os.getcwd(), 'hero.png')
        if os.path.isfile(hero_png):
            bak = hero_png + '.bak'
            if not os.path.isfile(bak):
                try:
                    import shutil
                    shutil.copy2(hero_png, bak)
                    print(f'Backed up existing hero.png -> {bak}')
                except Exception as e:
                    print('Failed to backup existing hero.png:', e)

    resize_and_save(src, out, args.max_width, quality=args.quality)

    # Optionally replace hero.png with the generated webp
    # The script does not overwrite by default; user can move/rename as desired.


if __name__ == '__main__':
    main()
