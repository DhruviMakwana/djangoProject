"""Find unused files under Frontend/public/images."""
import re
from collections import defaultdict
from pathlib import Path

BASE = Path(__file__).resolve().parents[2]
PUBLIC = BASE / "Frontend" / "public" / "images"
CODE_DIRS = [BASE / "Frontend", BASE / "magneto_backend"]

KEEP_PPT_SLIDES = {
    "slide02_1.jpg", "slide03_1.png", "slide04_1.jpg", "slide04_2.jpg",
    "slide06_1.jpg", "slide07_1.png", "slide08_1.jpg", "slide08_2.jpg",
    "slide09_1.jpg", "slide09_2.jpg", "slide10_1.jpg", "slide10_2.jpg", "slide10_3.jpg",
    "slide12_5.jpg", "slide12_6.jpg", "slide13_2.jpg", "slide14_2.jpg", "slide14_3.jpg",
    "slide15_3.jpg", "slide16_4.jpg", "slide17_2.jpg", "slide18_4.jpg", "slide19_1.jpg",
    "slide20_1.jpg", "slide21_1.jpg", "slide21_2.jpg", "slide21_3.jpg",
}


def collect_files():
    files = {}
    for f in PUBLIC.rglob("*"):
        if f.is_file():
            rel = "/" + str(f.relative_to(PUBLIC.parent)).replace("\\", "/")
            files[rel] = f
    return files


def collect_refs():
    refs = set()
    pat1 = re.compile(r'["\'](/images/[^"\']+)["\']')
    pat2 = re.compile(r'["\'](images/[^"\']+)["\']')
    for code_dir in CODE_DIRS:
        for path in code_dir.rglob("*"):
            if path.suffix not in {".js", ".jsx", ".ts", ".tsx", ".css", ".py", ".json"}:
                continue
            try:
                text = path.read_text(encoding="utf-8", errors="ignore")
            except OSError:
                continue
            for m in pat1.findall(text) + pat2.findall(text):
                refs.add(("/" + m.lstrip("/")).split("?")[0])
            for m in re.findall(r"slide\d+_\d+\.[a-z]+", text, re.I):
                refs.add(f"/images/ppt/{m.lower()}")
    return refs


def main():
    all_files = collect_files()
    refs = collect_refs()

    used = set()
    for ref in refs:
        if ref in all_files:
            used.add(ref)
        else:
            base = ref.split("/")[-1]
            for p in all_files:
                if p.endswith("/" + base):
                    used.add(p)

    # Seed-required PPT slides (even if basename-only match missed)
    for p in all_files:
        if "/images/ppt/" in p and p.split("/")[-1] in KEEP_PPT_SLIDES:
            used.add(p)

    unused = sorted(set(all_files) - used)
    print(f"TOTAL {len(all_files)}  USED {len(used)}  UNUSED {len(unused)}")
    groups = defaultdict(list)
    for u in unused:
        parts = u.split("/")
        key = parts[3] if len(parts) > 4 else "root"
        groups[key].append(u)

    for key in sorted(groups):
        print(f"\n--- {key} ({len(groups[key])}) ---")
        for item in groups[key]:
            print(item)

    out = BASE / "magneto_backend" / "scripts" / "unused_public_images.txt"
    out.write_text("\n".join(unused), encoding="utf-8")
    print(f"\nWrote {out}")


if __name__ == "__main__":
    main()
