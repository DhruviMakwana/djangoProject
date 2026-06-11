"""Crop movie posters from BookMyShow screenshots into public/images/movies/."""
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    raise SystemExit("pip install pillow")

ROOT = Path(__file__).resolve().parents[2]
ASSETS = Path(r"C:\Users\user\.cursor\projects\c-magneto-mall-adyant\assets")
OUT = ROOT / "Frontend" / "public" / "images" / "movies"
OUT.mkdir(parents=True, exist_ok=True)

GRID1 = ASSETS / (
    "c__Users_user_AppData_Roaming_Cursor_User_workspaceStorage_734e17a20300b92223f1c6883da46f2a_"
    "images_image-bbfe8467-f148-4ef9-9553-f9cd69827e6b.png"
)
GRID2 = ASSETS / (
    "c__Users_user_AppData_Roaming_Cursor_User_workspaceStorage_734e17a20300b92223f1c6883da46f2a_"
    "images_image-d9a0492c-c9b0-4161-b4ae-ca9874ce82db.png"
)

GRID1_FILES = [
    "hai-jawani.jpg",
    "peddi.jpg",
    "heman.jpg",
    "bandar.jpg",
    "pati-patni-aur-woh.jpg",
    "krishnavataram.jpg",
    "chand-mera-dil.jpg",
    "bhoot-bangla.jpg",
]

GRID2_FILES = [
    "obsession.jpg",
    "bts-arirang-live.jpg",
    "bts-arirang-rebroadcast.jpg",
    "mayaru-bhauji-2.jpg",
    "dilwala.jpg",
]


def crop_grid(img_path, names, cols, poster_top_ratio, poster_bottom_ratio, left_pad_ratio, right_pad_ratio):
    img = Image.open(img_path).convert("RGB")
    w, h = img.size
    cell_w = w / cols
    rows = (len(names) + cols - 1) // cols

    for idx, name in enumerate(names):
        row = idx // cols
        col = idx % cols
        x0 = int(col * cell_w + cell_w * left_pad_ratio)
        x1 = int((col + 1) * cell_w - cell_w * right_pad_ratio)
        y0 = int(row * (h / rows) + (h / rows) * poster_top_ratio)
        y1 = int((row + 1) * (h / rows) - (h / rows) * poster_bottom_ratio)
        crop = img.crop((x0, y0, x1, y1))
        dest = OUT / name
        crop.save(dest, "JPEG", quality=90)
        print(f"saved {dest.name} {crop.size}")


if __name__ == "__main__":
    crop_grid(GRID1, GRID1_FILES, cols=4, poster_top_ratio=0.02, poster_bottom_ratio=0.34, left_pad_ratio=0.04, right_pad_ratio=0.04)
    crop_grid(GRID2, GRID2_FILES, cols=4, poster_top_ratio=0.02, poster_bottom_ratio=0.34, left_pad_ratio=0.04, right_pad_ratio=0.04)
