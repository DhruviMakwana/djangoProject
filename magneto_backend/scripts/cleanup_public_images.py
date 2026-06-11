"""Remove unreferenced files under Frontend/public/images (keeps seed + frontend fallbacks)."""
import re
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parents[2]
PUBLIC = BASE / "Frontend" / "public" / "images"
CODE_DIRS = [BASE / "Frontend", BASE / "magneto_backend"]

KEEP_PPT = {
    "slide02_1.jpg", "slide03_1.png", "slide04_1.jpg", "slide04_2.jpg",
    "slide06_1.jpg", "slide07_1.png", "slide08_1.jpg", "slide08_2.jpg",
    "slide09_1.jpg", "slide09_2.jpg", "slide10_1.jpg", "slide10_2.jpg", "slide10_3.jpg",
    "slide12_5.jpg", "slide12_6.jpg", "slide13_2.jpg", "slide14_2.jpg", "slide14_3.jpg",
    "slide15_3.jpg", "slide16_4.jpg", "slide17_2.jpg", "slide18_4.jpg", "slide19_1.jpg",
    "slide20_1.jpg", "slide21_1.jpg", "slide21_2.jpg", "slide21_3.jpg",
}


def collect_keep_paths():
    keep = set()
    pat = re.compile(r"/images/[A-Za-z0-9_./-]+\.(?:jpe?g|png|webp|gif|svg)", re.I)

    for code_dir in CODE_DIRS:
        for path in code_dir.rglob("*"):
            if path.suffix not in {".js", ".jsx", ".ts", ".tsx", ".css", ".py", ".json"}:
                continue
            try:
                text = path.read_text(encoding="utf-8", errors="ignore")
            except OSError:
                continue
            for m in pat.findall(text):
                keep.add(m.split("?")[0])
            for m in re.findall(r"slide\d+_\d+\.[a-z]+", text, re.I):
                keep.add(f"/images/ppt/{m.lower()}")

    # mallPhotos uses `${MALL}/file.jpg` — expand known mall filenames
    mall_dir = PUBLIC / "mall"
    if mall_dir.is_dir():
        for f in mall_dir.iterdir():
            if f.is_file():
                keep.add(f"/images/mall/{f.name}")

    for slide in KEEP_PPT:
        keep.add(f"/images/ppt/{slide}")

    # Brand logo
    keep.add("/brand/avinash-magneto-logo.png")
    return keep


def main():
    apply = "--apply" in sys.argv
    keep = collect_keep_paths()

    all_files = []
    for f in PUBLIC.rglob("*"):
        if f.is_file():
            rel = "/" + str(f.relative_to(PUBLIC.parent)).replace("\\", "/")
            all_files.append((rel, f))

    to_delete = []
    for rel, f in all_files:
        base = rel.split("/")[-1]
        if rel in keep:
            continue
        if "/images/ppt/" in rel and base in KEEP_PPT:
            continue
        # basename match (seeds may reference same file under different category copy)
        if any(k.endswith("/" + base) for k in keep):
            continue
        to_delete.append((rel, f))

    print(f"KEEP refs: {len(keep)}  FILES: {len(all_files)}  DELETE: {len(to_delete)}")
    for rel, _ in sorted(to_delete)[:30]:
        print(f"  - {rel}")
    if len(to_delete) > 30:
        print(f"  ... +{len(to_delete) - 30} more")

    if not apply:
        print("\nDry run — pass --apply to delete.")
        return

    deleted = 0
    for rel, f in to_delete:
        try:
            f.unlink()
            deleted += 1
        except OSError as exc:
            print(f"FAILED {rel}: {exc}")

    # Remove empty dirs
    for d in sorted(PUBLIC.rglob("*"), reverse=True):
        if d.is_dir() and not any(d.iterdir()):
            d.rmdir()

    print(f"\nDeleted {deleted} files.")


if __name__ == "__main__":
    main()
