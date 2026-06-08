"""Download gallery images from magnetothemall.com pages."""
import json
import os
import re
import ssl
import urllib.request

BASE = "https://www.magnetothemall.com"
OUT = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "Frontend", "public", "images", "official")
)
PAGES = {
    "food": f"{BASE}/food-zone/",
    "offices": f"{BASE}/offices/",
    "store": f"{BASE}/storeshopping/",
    "guestrooms": f"{BASE}/guestrooms/",
}


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; MagnetoSeed/1.0)"})
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, timeout=90, context=ctx) as resp:
        return resp.read().decode("utf-8", errors="ignore")


def extract_images(html, limit=12):
    found = []
    patterns = [
        r'(https?://[^"\']+/wp-content/uploads/[^"\']+\.(?:jpg|jpeg|png|webp))',
        r'(/wp-content/uploads/[^"\']+\.(?:jpg|jpeg|png|webp))',
    ]
    for pat in patterns:
        for m in re.finditer(pat, html, re.I):
            url = m.group(1)
            if url.startswith("/"):
                url = BASE + url
            low = url.lower()
            if any(x in low for x in ("logo", "icon", "favicon", "150x150", "gravatar", "avatar")):
                continue
            if url not in found:
                found.append(url)
            if len(found) >= limit:
                return found
    return found


def download(url, dest):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, timeout=90, context=ctx) as resp:
        data = resp.read()
    with open(dest, "wb") as f:
        f.write(data)
    return len(data)


def main():
    os.makedirs(OUT, exist_ok=True)
    manifest = {}
    for key, page_url in PAGES.items():
        try:
            html = fetch(page_url)
            imgs = extract_images(html, limit=10)
            saved = []
            for i, img_url in enumerate(imgs, 1):
                ext = os.path.splitext(img_url.split("?")[0])[1] or ".jpg"
                filename = f"{key}-gallery-{i:02d}{ext}"
                dest = os.path.join(OUT, filename)
                try:
                    size = download(img_url, dest)
                    saved.append(f"/images/official/{filename}")
                    print(f"  {filename}: {size // 1024}KB")
                except Exception as exc:
                    print(f"  skip {img_url}: {exc}")
            manifest[key] = saved
        except Exception as exc:
            print(f"{key}: FAILED {exc}")
            manifest[key] = []

    manifest_path = os.path.join(OUT, "gallery_manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    print("manifest:", manifest_path)


if __name__ == "__main__":
    main()
