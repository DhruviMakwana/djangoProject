"""
Curated real Avinash Magneto Mall photos (client folder magneto_photos).
Each source file used once — duplicates in the client folder are skipped.
"""

import re

MALL = "/images/mall"
SOURCE_DIR = r"C:\Users\user\Desktop\magneto_photos"

CURATED_FILES = {
    "IMG_20260414_182841.jpg": "exterior-dusk.jpg",
    "IMG_20260414_175235.jpg": "atrium-multilevel.jpg",
    "IMG_20260414_175516.jpg": "atrium-pvr-wings.jpg",
    "IMG_20260414_180437.jpg": "atrium-snitch-escalator.jpg",
    "IMG_20260414_180103.jpg": "corridor-crossword.jpg",
    "IMG_20260414_175819.jpg": "food-court-wide.jpg",
    "IMG_20260414_175755.jpg": "food-london-shakes-momos.jpg",
    "IMG_20260414_182524.jpg": "food-kfc-pantaloons.jpg",
    "IMG_20260414_175943.jpg": "fun-timezone.jpg",
    "IMG_20260414_180355.jpg": "fun-kids-car.jpg",
    "IMG_20260414_181132.jpg": "stores-lifestyle-homecentre.jpg",
    "IMG_20260414_181624.jpg": "stores-da-milano-row.jpg",
    "IMG_20260414_181850.jpg": "stores-sunglass-stevemadden.jpg",
    "IMG_20260414_180819.jpg": "stores-kisna-souled.jpg",
    "IMG_20260414_182131.jpg": "stores-nykaa-blackberrys.jpg",
    "IMG_20260414_181239.jpg": "stores-uspolo-madame.jpg",
    "IMG_20260414_181027.jpg": "corridor-asics-w.jpg",
}

LOGO_SOURCE = r"C:\Users\user\Downloads\WhatsApp Image 2026-06-06 at 7.01.13 PM.jpeg"
LOGO_PUBLIC = "/brand/avinash-magneto-logo.png"


def mall_path(name):
    return f"{MALL}/{name}"


EXTERIOR = mall_path("exterior-dusk.jpg")
ATRIUM_MULTI = mall_path("atrium-multilevel.jpg")
ATRIUM_PVR = mall_path("atrium-pvr-wings.jpg")
HOME_HERO_1 = mall_path("exterior-dusk-hero.jpg")
HOME_HERO_2 = mall_path("atrium-multilevel-hero.jpg")
HOME_HERO_3 = mall_path("atrium-pvr-wings-hero.jpg")
HOME_HERO_POOL = [HOME_HERO_1, HOME_HERO_2, HOME_HERO_3]
ATRIUM_SNITCH = mall_path("atrium-snitch-escalator.jpg")
CORRIDOR_CROSSWORD = mall_path("corridor-crossword.jpg")
FOOD_COURT = mall_path("food-court-wide.jpg")
FOOD_SHAKES_MOMOS = mall_path("food-london-shakes-momos.jpg")
FOOD_KFC = mall_path("food-kfc-pantaloons.jpg")
FUN_TIMEZONE = mall_path("fun-timezone.jpg")
FUN_KIDS_CAR = mall_path("fun-kids-car.jpg")
STORES_LIFESTYLE = mall_path("stores-lifestyle-homecentre.jpg")
STORES_DA_MILANO = mall_path("stores-da-milano-row.jpg")
STORES_SUNGLASS = mall_path("stores-sunglass-stevemadden.jpg")
STORES_KISNA = mall_path("stores-kisna-souled.jpg")
STORES_NYKAA = mall_path("stores-nykaa-blackberrys.jpg")
STORES_USPOLO = mall_path("stores-uspolo-madame.jpg")
CORRIDOR_ASICS = mall_path("corridor-asics-w.jpg")

ABOUT_GALLERY = [
    (EXTERIOR, "Avinash Magneto The Mall — G.E. Road, Raipur", True),
    (ATRIUM_MULTI, "Multi-level shopping atrium", False),
    (FOOD_COURT, "Food court and dining deck", False),
    (FUN_TIMEZONE, "Timezone arcade and gaming zone", False),
    (STORES_LIFESTYLE, "Lifestyle and Home Centre", False),
    (STORES_NYKAA, "Premium fashion and beauty", False),
    (ATRIUM_SNITCH, "Shopping corridors across floors", False),
    (STORES_SUNGLASS, "International brands at Magneto", False),
]

STORE_POOL = [
    STORES_NYKAA,
    STORES_LIFESTYLE,
    STORES_SUNGLASS,
    STORES_KISNA,
    STORES_DA_MILANO,
    STORES_USPOLO,
    CORRIDOR_ASICS,
    ATRIUM_SNITCH,
]

FOOD_POOL = [
    FOOD_COURT,
    FOOD_SHAKES_MOMOS,
    FOOD_KFC,
    ATRIUM_MULTI,
]

FUN_POOL = [
    FUN_TIMEZONE,
    ATRIUM_PVR,
    FUN_KIDS_CAR,
    ATRIUM_MULTI,
    ATRIUM_SNITCH,
]

EXPERIENCE_POOL = [
    EXTERIOR,
    FOOD_COURT,
    FUN_TIMEZONE,
]

MALL_FOOD_RULES = [
    ("london shakes", FOOD_SHAKES_MOMOS),
    ("momos", FOOD_SHAKES_MOMOS),
    ("wow chicken", FOOD_COURT),
    ("sandwich", FOOD_COURT),
    ("moti mahal", FOOD_COURT),
    ("kfc", FOOD_KFC),
    ("domino", ATRIUM_MULTI),
    ("mcdonald", ATRIUM_MULTI),
]

FUN_FEATURE_BY_TITLE = {
    "TIMEZONE": FUN_TIMEZONE,
    "JUMPY": ATRIUM_PVR,
    "KOOL KIDZ": FUN_KIDS_CAR,
    "KIDS CAR": ATRIUM_SNITCH,
    "Doodle & Dandy": ATRIUM_MULTI,
    "Doodle Dandy": ATRIUM_MULTI,
}

FUN_PHOTO_BY_KEY = [
    ("timezone", FUN_TIMEZONE),
    ("jumpy", ATRIUM_PVR),
    ("kool kidz", FUN_KIDS_CAR),
    ("kids car", ATRIUM_SNITCH),
    ("doodle", ATRIUM_MULTI),
    ("dandy", ATRIUM_MULTI),
    ("pvr", ATRIUM_PVR),
]


def resolve_fun_photo(name):
    if not name:
        return None
    exact = FUN_FEATURE_BY_TITLE.get(name.strip())
    if exact:
        return exact
    for variant, path in FUN_FEATURE_BY_TITLE.items():
        if variant.lower() == name.strip().lower():
            return path
    low = name.lower()
    for key, path in FUN_PHOTO_BY_KEY:
        if key in low:
            return path
    return None


def resolve_mall_food_photo(name):
    low = (name or "").lower().replace("'", "").replace("&", " and ")
    norm = re.sub(r"[^a-z0-9]+", " ", low).strip()
    for key, path in MALL_FOOD_RULES:
        if key in norm:
            return path
    return None
