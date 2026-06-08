"""Scrape tenant lists from magnetothemall.com (all floor pages)."""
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
OTHER_URLS = {
    "food": f"{BASE}/food-zone/",
    "fun": f"{BASE}/fun-game/",
    "guestrooms": f"{BASE}/guestrooms/",
    "floor_map": f"{BASE}/floor-map/",
}

SKIP = {
    "filter", "store & shopping", "food zone", "fun & game", "fun & games",
    "upper basement", "ground floor", "first floor", "second floor", "third floor",
    "magneto guestroom", "floor map", "customer services",
}
FOOD_ONLY = {
    "barbeque nation", "baskin robbins", "ccd", "corn & corn", "corn & cream",
    "domino", "dosa plaza", "haldiram", "keventer", "kfc", "mcdonald",
    "momos adda", "moti mahal", "pizza hut", "sandwich junction",
    "shree g mukhwas", "sip n snacks", "tds", "the london shakes", "wow chicken",
    "subway", "chaayos", "pizza", "coffee", "cafe",
}


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; MagnetoSeed/1.0)"})
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, timeout=60, context=ctx) as resp:
        return resp.read().decode("utf-8", errors="ignore")


def clean(text):
    t = unescape(re.sub(r"<[^>]+>", "", text))
    t = re.sub(r"\s+", " ", t).strip()
    return t


def extract_names(html):
    names = []
    patterns = [
        r"<h3[^>]*>(.*?)</h3>",
        r"<h4[^>]*>(.*?)</h4>",
        r"<h5[^>]*>(.*?)</h5>",
        r'class="[^"]*store[^"]*title[^"]*"[^>]*>(.*?)</',
        r'alt="([^"]{2,60})"',
    ]
    for pat in patterns:
        for m in re.finditer(pat, html, re.I | re.S):
            raw = clean(m.group(1))
            if not raw or len(raw) < 2 or len(raw) > 80:
                continue
            if raw.lower() in SKIP:
                continue
            if raw.lower().startswith("for times to have adventure"):
                continue
            names.append(raw)

    # anchor text in store listings
    for m in re.finditer(r'<a[^>]+href="[^"]*store[^"]*"[^>]*>(.*?)</a>', html, re.I | re.S):
        raw = clean(m.group(1))
        if raw and 2 < len(raw) < 60 and raw.lower() not in SKIP:
            names.append(raw)

    seen = set()
    out = []
    for n in names:
        k = n.lower()
        if k not in seen:
            seen.add(k)
            out.append(n)
    return out


def floor_from_url(url):
    if "upper-basement" in url:
        return "Upper Basement"
    if "ground-floor" in url:
        return "Ground Floor"
    if "first-floor" in url:
        return "First Floor"
    if "second-floor" in url:
        return "Second Floor"
    if "third-floor" in url:
        return "Third Floor"
    return "Ground Floor"


def categorize(name):
    low = name.lower()
    if low in FOOD_ONLY or any(f in low for f in ("pizza", "mcdonald", "kfc", "domino", "food", "cafe", "grill", "bistro")):
        return "Food & Dining"
    if "spa" in low or "cloud 9" in low:
        return "Wellness"
    if "optical" in low or "vision" in low:
        return "Optical"
    if any(k in low for k in ("kid", "bonzai", "jony")):
        return "Kids"
    if any(k in low for k in ("nike", "adidas", "puma", "asics", "sport", "reebok")):
        return "Sportswear"
    if any(k in low for k in ("colorbar", "nykaa", "ajmal", "beauty", "cosmetic")):
        return "Beauty"
    if any(k in low for k in ("crocs", "bata", "metro", "foot", "shoe", "clarks")):
        return "Footwear"
    if any(k in low for k in ("digital", "reliance", "vivo", "electronics")):
        return "Electronics"
    if any(k in low for k in ("pub", "downing", "bar")):
        return "Dining & Nightlife"
    if any(k in low for k in ("timezone", "jumpy", "doodle", "gaming", "game")):
        return "Entertainment"
    return "Fashion & Lifestyle"


def main():
    stores_by_floor = {}
    all_stores = []

    for url in FLOOR_URLS:
        try:
            html = fetch(url)
            floor = floor_from_url(url)
            names = [n for n in extract_names(html) if n.lower() not in FOOD_ONLY and n.lower() != "filter"]
            stores_by_floor[floor] = names
            all_stores.extend(names)
            print(f"{floor}: {len(names)} from {url}")
        except Exception as e:
            print(f"FAIL {url}: {e}")

    seen = set()
    stores_unique = []
    for n in all_stores:
        k = n.lower()
        if k not in seen:
            seen.add(k)
            stores_unique.append(n)

    data = {"stores": stores_unique, "stores_by_floor": stores_by_floor, "food": [], "fun": [], "guestrooms_text": ""}

    for key, url in OTHER_URLS.items():
        try:
            html = fetch(url)
            if key == "food":
                data["food"] = [n for n in extract_names(html) if n.lower() not in ("filter",) and len(n) < 50]
            elif key == "fun":
                data["fun"] = [
                    n for n in extract_names(html)
                    if len(n) < 50 and not n.lower().startswith("for times")
                ]
                # known anchors from site
                for fixed in ("TIMEZONE", "JUMPY", "KOOL KIDZ", "KIDS CAR", "Doodle & Dandy"):
                    if fixed.lower() not in {x.lower() for x in data["fun"]}:
                        data["fun"].append(fixed)
            elif key == "guestrooms":
                data["guestrooms_text"] = clean(re.search(r"<body[^>]*>(.*)</body>", html, re.S).group(1))[:3000] if re.search(r"<body", html) else ""
            print(f"{key}: {len(data.get(key, []) if isinstance(data.get(key), list) else [1])}")
        except Exception as e:
            print(f"FAIL {key}: {e}")

    out = os.path.join(os.path.dirname(__file__), "..", "data", "official_site_tenants.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

    print(f"\nTotal unique stores: {len(stores_unique)}")
    print(f"Food outlets: {len(data['food'])}")
    print(f"Fun zones: {data['fun']}")


if __name__ == "__main__":
    main()
