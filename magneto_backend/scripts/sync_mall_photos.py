"""Copy curated client photos + logo into Frontend/public."""
import os
import shutil
import sys

BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
PUBLIC = os.path.join(BASE, "Frontend", "public")

sys.path.insert(0, os.path.join(BASE, "magneto_backend"))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "magneto_backend.settings")

from magneto_app.mall_photos import CURATED_FILES, LOGO_SOURCE, SOURCE_DIR  # noqa: E402

HERO_VARIANTS = {
    "exterior-dusk.jpg": "exterior-dusk-hero.jpg",
    "atrium-multilevel.jpg": "atrium-multilevel-hero.jpg",
    "atrium-pvr-wings.jpg": "atrium-pvr-wings-hero.jpg",
}


def write_hero_variant(src_path, dest_path, max_width=1920, quality=82):
    from PIL import Image

    with Image.open(src_path) as img:
        img = img.convert("RGB")
        w, h = img.size
        if w > max_width:
            nh = int(h * (max_width / w))
            img = img.resize((max_width, nh), Image.Resampling.LANCZOS)
        img.save(dest_path, "JPEG", quality=quality, optimize=True)


def main():
    mall_dir = os.path.join(PUBLIC, "images", "mall")
    brand_dir = os.path.join(PUBLIC, "brand")
    os.makedirs(mall_dir, exist_ok=True)
    os.makedirs(brand_dir, exist_ok=True)

    copied = 0
    for src_name, dest_name in CURATED_FILES.items():
        src = os.path.join(SOURCE_DIR, src_name)
        dest = os.path.join(mall_dir, dest_name)
        if not os.path.isfile(src):
            print(f"SKIP missing: {src_name}")
            continue
        shutil.copy2(src, dest)
        copied += 1
        print(f"  {dest_name} <- {src_name}")

    logo_dest = os.path.join(brand_dir, "avinash-magneto-logo.png")
    if os.path.isfile(LOGO_SOURCE):
        try:
            from PIL import Image

            img = Image.open(LOGO_SOURCE).convert("RGBA")
            px = img.load()
            w, h = img.size
            for y in range(h):
                for x in range(w):
                    r, g, b, a = px[x, y]
                    if r < 40 and g < 40 and b < 40:
                        px[x, y] = (r, g, b, 0)
            bbox = img.getbbox()
            if bbox:
                img = img.crop(bbox)
            img.save(logo_dest, "PNG")
            print(f"  logo (transparent PNG) <- {LOGO_SOURCE}")
        except Exception:
            shutil.copy2(LOGO_SOURCE, logo_dest.replace(".png", ".jpg"))
            print(f"  logo (fallback copy) <- {LOGO_SOURCE}")
    else:
        print(f"WARN logo missing: {LOGO_SOURCE}")

    hero_count = 0
    for src_name, hero_name in HERO_VARIANTS.items():
        src = os.path.join(mall_dir, src_name)
        dest = os.path.join(mall_dir, hero_name)
        if not os.path.isfile(src):
            print(f"SKIP hero (missing source): {src_name}")
            continue
        try:
            write_hero_variant(src, dest)
            hero_count += 1
            size_kb = os.path.getsize(dest) // 1024
            print(f"  {hero_name} (compressed ~{size_kb} KB) <- {src_name}")
        except Exception as exc:
            print(f"WARN hero compress failed for {src_name}: {exc}")

    print(f"Done — {copied} mall photos synced, {hero_count} hero variants.")


if __name__ == "__main__":
    main()
