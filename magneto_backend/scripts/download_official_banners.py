"""Download hero/banner images from magnetothemall.com into Frontend/public/images/official/."""
import os
import re
import ssl
import urllib.request

BASE = "https://www.magnetothemall.com"
PAGES = {
    "food-zone-banner": f"{BASE}/food-zone/",
    "fun-games-banner": f"{BASE}/fun-game/",
    "clubroom-banner": f"{BASE}/guestrooms/",
    "movies-banner": f"{BASE}/movies/",
    "store-shopping-banner": f"{BASE}/storeshopping/",
}

OUT = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "Frontend", "public", "images", "official")
)


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; MagnetoSeed/1.0)"})
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, timeout=90, context=ctx) as resp:
        return resp.read().decode("utf-8", errors="ignore")


def pick_banner_url(html):
    patterns = [
        r'background-image:\s*url\(["\']?([^"\')\s]+)["\']?\)',
        r'data-bg=["\']([^"\']+\.(?:jpg|jpeg|png|webp))',
        r'(https?://[^"\']+/wp-content/uploads/[^"\']+\.(?:jpg|jpeg|png|webp))',
        r'(/wp-content/uploads/[^"\']+\.(?:jpg|jpeg|png|webp))',
        r'<img[^>]+src=["\']([^"\']+\.(?:jpg|jpeg|png|webp))[^"\']*["\']',
    ]
    candidates = []
    for pat in patterns:
        for m in re.finditer(pat, html, re.I):
            url = m.group(1).strip()
            if url.startswith("/"):
                url = BASE + url
            low = url.lower()
            if any(x in low for x in ("logo", "icon", "favicon", "avatar", "150x150", "gravatar")):
                continue
            candidates.append(url)
    # Prefer large wp-content uploads
    wp = [u for u in candidates if "wp-content/uploads" in u]
    if wp:
        return wp[0]
    return candidates[0] if candidates else None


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
    for name, page_url in PAGES.items():
        try:
            html = fetch(page_url)
            img_url = pick_banner_url(html)
            if not img_url:
                print(f"  {name}: no image found")
                continue
            ext = os.path.splitext(img_url.split("?")[0])[1] or ".jpg"
            filename = f"{name}{ext}"
            dest = os.path.join(OUT, filename)
            size = download(img_url, dest)
            manifest[name] = f"/images/official/{filename}"
            print(f"  {name}: {size // 1024}KB -> {filename}")
        except Exception as exc:
            print(f"  {name}: FAILED {exc}")
    print("Done.", manifest)


if __name__ == "__main__":
    main()
