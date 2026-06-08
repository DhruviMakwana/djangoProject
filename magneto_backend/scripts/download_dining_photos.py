"""Download food photos into Frontend/public/images/dining/ (one unique image per outlet)."""
import os
import time
import urllib.request

OUT = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "Frontend", "public", "images", "dining")
)
os.makedirs(OUT, exist_ok=True)

UNSPLASH = "https://images.unsplash.com/photo-{id}?w=1280&q=80"
PEXELS = "https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=1280"
PIXABAY = "https://cdn.pixabay.com/photo/{path}"

PHOTOS = {
    "mcdonalds.jpg": PIXABAY.format(path="2016/03/05/19/02/hamburger-1238246_1280.jpg"),
    "kfc.jpg": UNSPLASH.format(id="1626082927389-6cd097cdc6ec"),
    "barbeque-nation.jpg": UNSPLASH.format(id="1555939594-58d7cb561ad1"),
    "cafe-coffee-day.jpg": PEXELS.format(id=302899),
    "dominos.jpg": PEXELS.format(id=825661),
    "pizza-hut.jpg": PEXELS.format(id=1146760),
    "subway.jpg": PEXELS.format(id=1600711),
    "sandwich-junction.jpg": UNSPLASH.format(id="1528735602780-2552fd46c7af"),
    "haldirams.jpg": UNSPLASH.format(id="1601050690597-df0568f70950"),
    "baskin-robbins.jpg": UNSPLASH.format(id="1563805042-7684c019e1cb"),
    "corn-cream.jpg": UNSPLASH.format(id="1547592166-23ac45744acd"),
    "keventer.jpg": UNSPLASH.format(id="1509440159596-0249088772ff"),
    "momos-adda.jpg": UNSPLASH.format(id="1563245372-f21724e3856d"),
    "moti-mahal.jpg": UNSPLASH.format(id="1585937421612-70a008356fbe"),
    "mukhwas.jpg": UNSPLASH.format(id="1488477181946-6428a0291777"),
    "sip-n-snacks.jpg": UNSPLASH.format(id="1621996346565-e3dbc646d9a9"),
    "tds.jpg": UNSPLASH.format(id="1546833999-b9f581a1996d"),
    "london-shakes.jpg": UNSPLASH.format(id="1572490122747-3968b75cc699"),
    "wow-chicken.jpg": UNSPLASH.format(id="1598103442097-8b74394b95c6"),
    "dosa-plaza.jpg": "https://foodish-api.com/images/dosa/dosa90.jpg",
    "corn-street-food.jpg": "https://foodish-api.com/images/samosa/samosa14.jpg",
}


def download(url, dest):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read()
    if len(data) < 5000:
        raise ValueError(f"too small ({len(data)} bytes)")
    with open(dest, "wb") as f:
        f.write(data)
    return len(data)


for name, url in PHOTOS.items():
    dest = os.path.join(OUT, name)
    try:
        size = download(url, dest)
        print(f"OK {name} ({size})")
    except Exception as exc:
        print(f"FAIL {name}: {exc}")
    time.sleep(0.4)
