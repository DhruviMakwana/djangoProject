"""Download store brand logos from magnetothemall.com floor pages."""
import json
import os
import re
import ssl
import urllib.request
from html import unescape

BASE = "https://www.magnetothemall.com"
FLOOR_URLS = [
    f"{BASE}/store-upper-basement/",
    f"{BASE}/store-ground-floor/",
    f"{BASE}/store-first-floor/",
    f"{BASE}/store-second-floor/",
    f"{BASE}/store-third-floor/",
    f"{BASE}/storeshopping/",
]
OUT_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "Frontend", "public", "images", "store-logos")
)
MANIFEST = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "data", "store_logos.json")
)
FRONT_MANIFEST = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "Frontend", "shared", "config", "storeLogos.manifest.json")
)


def fetch(url):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
        },
    )
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, timeout=90, context=ctx) as resp:
        return resp.read().decode("utf-8", errors="ignore")


def slug(name):
    s = re.sub(r"[^a-zA-Z0-9]+", "-", name.strip().lower()).strip("-")
    return s[:60] or "store"


def clean(text):
    return re.sub(r"\s+", " ", unescape(re.sub(r"<[^>]+>", "", text))).strip()


def extract_logo_pairs(html):
    """Match store title blocks with nearby img src in wp-content."""
    pairs = []
    seen = set()

    for m in re.finditer(
        r'<img[^>]+(?:src|data-src|data-lazy-src)=["\']([^"\']+wp-content/uploads/[^"\']+\.(?:png|jpg|jpeg|webp|svg))["\'][^>]*>',
        html,
        re.I,
    ):
        img = m.group(1)
        if img.startswith("/"):
            img = BASE + img
        chunk = html[m.end() : m.end() + 900]
        title_m = re.search(r"<h[345][^>]*>(.*?)</h[345]>", chunk, re.I | re.S)
        if not title_m:
            continue
        title = clean(title_m.group(1))
        if not title or len(title) < 2 or len(title) > 60:
            continue
        low = title.lower()
        if low in {"filter", "store", "magneto the mall"} or low in seen:
            continue
        seen.add(low)
        pairs.append((title, img))

    for m in re.finditer(
        r'<img[^>]+(?:src|data-src|data-lazy-src)=["\']([^"\']+/wp-content/uploads/[^"\']+\.(?:png|jpg|jpeg|webp))["\'][^>]*alt=["\']([^"\']{2,50})["\']',
        html,
        re.I,
    ):
        img, alt = m.group(1), clean(m.group(2))
        if alt.lower() in {"logo", "icon", "magneto", "store"}:
            continue
        key = alt.lower()
        if key in seen:
            continue
        seen.add(key)
        if img.startswith("/"):
            img = BASE + img
        pairs.append((alt, img))

    return pairs


def download(url, dest):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, timeout=60, context=ctx) as resp:
        data = resp.read()
    with open(dest, "wb") as f:
        f.write(data)
    return len(data)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    manifest = {}
    seen_names = set()

    for page_url in FLOOR_URLS:
        try:
            html = fetch(page_url)
            for name, img_url in extract_logo_pairs(html):
                key = name.lower()
                if key in seen_names:
                    continue
                seen_names.add(key)
                ext = os.path.splitext(img_url.split("?")[0])[1] or ".png"
                if ext.lower() not in (".png", ".jpg", ".jpeg", ".webp", ".svg"):
                    ext = ".png"
                filename = f"{slug(name)}{ext}"
                dest = os.path.join(OUT_DIR, filename)
                try:
                    download(img_url, dest)
                    manifest[name] = f"/images/store-logos/{filename}"
                    print(f"  {name} -> {filename}")
                except Exception as exc:
                    print(f"  skip {name}: {exc}")
        except Exception as exc:
            print(f"FAIL {page_url}: {exc}")

    with open(MANIFEST, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
    os.makedirs(os.path.dirname(FRONT_MANIFEST), exist_ok=True)
    with open(FRONT_MANIFEST, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
    print(f"Saved {len(manifest)} logos -> {MANIFEST}")


if __name__ == "__main__":
    main()
