"""Download movie posters into Frontend/public/images/movies/"""
import os
import re
import time
import urllib.request

OUT = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "Frontend", "public", "images", "movies")
)
os.makedirs(OUT, exist_ok=True)

DIRECT = {
    "mufasa.jpg": "https://www.acmodasi.in/amdb/images/movie/k/y/mufasa-the-lion-king-2024-3SXWHj.jpg",
    "pushpa2.jpg": "https://www.acmodasi.in/amdb/images/movie/0/2/pushpa-2-the-rule-2024-8irVw8.jpg",
    "chhaava.jpg": "https://www.acmodasi.in/amdb/images/movie/0/5/chhaava-2025-7tAOrt.jpg",
    "sonic3.jpg": "https://image.tmdb.org/t/p/w500/d8Ryb8AunYAuycVKDp5HpdWPKgC.jpg",
    "skyforce.jpg": "https://stat1.bollywoodhungama.in/wp-content/uploads/2025/01/Sky-Force-3.jpg",
    "deva.jpg": "https://stat4.bollywoodhungama.in/wp-content/uploads/2025/01/Deva-5.jpg",
}

PAGES = {
    "pushpa2.jpg": "https://www.acmodasi.in/amdb/movie/857598-pushpa-2-the-rule-2024/images",
    "chhaava.jpg": "https://www.acmodasi.in/amdb/movie/1196943-chhaava-2025/images",
    "sonic3.jpg": "https://www.acmodasi.in/amdb/movie/638058-sonic-the-hedgehog-3-2024/images",
    "skyforce.jpg": "https://www.acmodasi.in/amdb/movie/1163196-sky-force-2025/images",
    "deva.jpg": "https://www.acmodasi.in/amdb/movie/1369687-deva-2025/images",
}


def download(url, dest):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read()
    if len(data) < 3000:
        raise ValueError(f"too small ({len(data)} bytes)")
    with open(dest, "wb") as f:
        f.write(data)
    return len(data)


def scrape_first_jpg(page_url):
    req = urllib.request.Request(page_url, headers={"User-Agent": "Mozilla/5.0"})
    html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    matches = re.findall(r'href="(https://www\.acmodasi\.in/amdb/images/movie/[^"]+\.jpg)"', html)
    if not matches:
        matches = re.findall(r'(https://www\.acmodasi\.in/amdb/images/movie/[^"\s]+\.jpg)', html)
    return matches[0] if matches else None


for name, url in DIRECT.items():
    dest = os.path.join(OUT, name)
    try:
        size = download(url, dest)
        print(f"OK {name} ({size}) direct")
        continue
    except Exception as exc:
        print(f"direct fail {name}: {exc}")

    page = PAGES.get(name)
    if not page:
        continue
    time.sleep(1.2)
    try:
        img_url = scrape_first_jpg(page)
        if not img_url:
            print(f"scrape miss {name}")
            continue
        size = download(img_url, dest)
        print(f"OK {name} ({size}) scraped")
    except Exception as exc:
        print(f"scrape fail {name}: {exc}")
