"""Download store page slider images (slides 2–3). Home events banner uses CMS upcoming_events."""
import os
import urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "Frontend", "public", "images"))
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}

DOWNLOADS = {
    # Store slider — fashion photography (slides 2–3; slide 1 = CMS jewellery hero)
    os.path.join(ROOT, "store", "calvin-klein-banner.jpg"): "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&h=1080&fit=crop&q=85&auto=format",
    os.path.join(ROOT, "store", "calvin-klein-banner-2.jpg"): "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&h=1080&fit=crop&q=85&auto=format",
}


def download(url, dest):
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = resp.read()
    with open(dest, "wb") as f:
        f.write(data)
    return len(data)


if __name__ == "__main__":
    for dest, url in DOWNLOADS.items():
        try:
            size = download(url, dest)
            print(f"OK {os.path.basename(dest)} ({size})")
        except Exception as exc:
            print(f"FAIL {os.path.basename(dest)}: {exc}")
