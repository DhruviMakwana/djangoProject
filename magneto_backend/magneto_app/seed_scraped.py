"""
Seed Store, Food Zone, Fun & Games, Clubroom, Mall Map from scraped official_site_tenants.json
Run scrape first: python scripts/scrape_official_site.py
"""
import json
import os
import re

from django.core.management.base import BaseCommand

from magneto_app.mall_photos import (
    ATRIUM_PVR,
    FOOD_COURT,
    FUN_POOL,
    FUN_TIMEZONE,
    resolve_fun_photo,
    resolve_mall_food_photo,
)
from magneto_app.seed_utils import get_or_create_file
from magneto_app.models import (
    StoreBrand,
    FoodZoneRestaurant,
    FunGamesHero,
    FunGamesStat,
    FunGamesFeature,
    FunGamesPass,
    FunGamesStory,
    FunGamesBanner,
    FunGamesCta,
    ClubroomHero,
    ClubroomMarqueeItem,
    ClubroomFeaturedHeader,
    ClubroomFeaturedNight,
    ClubroomHighlightsHeader,
    ClubroomHighlight,
    ClubroomVenueSection,
    ClubroomVenueItem,
    ClubroomCta,
    MallMapStore,
)

PPT = "/images/ppt"
OFFICIAL = "/images/official"
FUN_GALLERY = FUN_POOL
CLUB_GALLERY = [
    f"{OFFICIAL}/guestrooms-gallery-07.jpg",
    f"{OFFICIAL}/guestrooms-gallery-08.jpg",
    f"{OFFICIAL}/guestrooms-gallery-09.jpg",
    f"{OFFICIAL}/guestrooms-gallery-10.jpg",
    f"{OFFICIAL}/clubroom-banner.jpg",
]
CLUBROOM_VENUE_PHOTOS = {
    "guest room": CLUB_GALLERY[0],
    "deluxe room": CLUB_GALLERY[1],
    "executive suite": CLUB_GALLERY[2],
    "10 downing street": FOOD_COURT,
    "10 downing street pub": FOOD_COURT,
    "pvr cinemas": ATRIUM_PVR,
    "pvr": ATRIUM_PVR,
    "hotel hyatt": f"{OFFICIAL}/clubroom-banner.jpg",
}


def clubroom_photo_for(name, fallback):
    key = clean_name(name).lower()
    return CLUBROOM_VENUE_PHOTOS.get(key, fallback)


def mall_map_zone_for(name, category):
    """Map tenant to mall-map filter zone (retail, food, gaming, beauty, services)."""
    low_name = (name or "").lower()
    low_cat = (category or "").lower()
    if any(k in low_cat for k in ("food", "dining", "cafe", "restaurant", "nightlife", "pub")):
        return "food"
    if any(
        k in low_name or k in low_cat
        for k in ("pvr", "timezone", "jumpy", "doodle", "cinema", "entertainment", "games")
    ):
        return "gaming"
    if any(k in low_cat for k in ("beauty", "spa", "wellness", "optical")):
        return "beauty"
    if any(k in low_cat for k in ("business", "office", "bank", "service")) or "offizo" in low_name:
        return "services"
    return "retail"
STORE_GALLERY = [
    f"{OFFICIAL}/store-gallery-07.jpg",
    f"{OFFICIAL}/store-gallery-08.jpg",
    f"{OFFICIAL}/store-gallery-09.jpg",
    f"{OFFICIAL}/store-gallery-10.jpg",
    f"{OFFICIAL}/store-shopping-banner.jpg",
]

STORE_LOGOS_MANIFEST = os.path.join(
    os.path.dirname(__file__), "..", "data", "store_logos.json"
)


def load_store_logos():
    path = os.path.abspath(STORE_LOGOS_MANIFEST)
    if not os.path.isfile(path):
        return {}
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def normalize_logo_key(name):
    return re.sub(r"[^a-z0-9]+", " ", (name or "").strip().lower()).strip()


def resolve_store_logo(name, manifest):
    if not name or not manifest:
        return None
    key = normalize_logo_key(name)
    for manifest_name, path in manifest.items():
        mk = normalize_logo_key(manifest_name)
        if mk == key or mk in key or key in mk:
            return path
    return None
DINING_DIR = "/images/dining"
FOOD_IMAGE_RULES = sorted(
    [
        ("corn and corn", "corn-street-food.jpg"),
        ("corn and cream", "corn-cream.jpg"),
        ("barbeque", "barbeque-nation.jpg"),
        ("baskin", "baskin-robbins.jpg"),
        ("ccd", "cafe-coffee-day.jpg"),
        ("coffee", "cafe-coffee-day.jpg"),
        ("domino", "dominos.jpg"),
        ("dosa", "dosa-plaza.jpg"),
        ("haldiram", "haldirams.jpg"),
        ("keventer", "keventer.jpg"),
        ("kfc", "kfc.jpg"),
        ("mcdonald", "mcdonalds.jpg"),
        ("momos", "momos-adda.jpg"),
        ("moti mahal", "moti-mahal.jpg"),
        ("mukhwas", "mukhwas.jpg"),
        ("pizza hut", "pizza-hut.jpg"),
        ("sandwich", "sandwich-junction.jpg"),
        ("sip n snack", "sip-n-snacks.jpg"),
        ("london shakes", "london-shakes.jpg"),
        ("wow chicken", "wow-chicken.jpg"),
        ("tds", "tds.jpg"),
        ("subway", "subway.jpg"),
    ],
    key=lambda pair: -len(pair[0]),
)


def _normalize_food_name(name):
    low = re.sub(r"[''`]", "", name.lower()).replace("&", " and ")
    return re.sub(r"[^a-z0-9]+", " ", low).strip()


def food_image_path(name):
    mall = resolve_mall_food_photo(name)
    if mall:
        return mall
    low = _normalize_food_name(name)
    for key, fname in FOOD_IMAGE_RULES:
        if key in low:
            return f"{DINING_DIR}/{fname}"
    return f"{DINING_DIR}/barbeque-nation.jpg"


FOOD_GALLERY = [
    f"{DINING_DIR}/barbeque-nation.jpg",
    f"{DINING_DIR}/baskin-robbins.jpg",
    f"{DINING_DIR}/cafe-coffee-day.jpg",
    f"{DINING_DIR}/corn-street-food.jpg",
    f"{DINING_DIR}/corn-cream.jpg",
    f"{DINING_DIR}/dominos.jpg",
    f"{DINING_DIR}/dosa-plaza.jpg",
    f"{DINING_DIR}/haldirams.jpg",
    f"{DINING_DIR}/keventer.jpg",
    f"{DINING_DIR}/kfc.jpg",
    f"{DINING_DIR}/mcdonalds.jpg",
    f"{DINING_DIR}/momos-adda.jpg",
    f"{DINING_DIR}/moti-mahal.jpg",
    f"{DINING_DIR}/pizza-hut.jpg",
    f"{DINING_DIR}/sandwich-junction.jpg",
    f"{DINING_DIR}/mukhwas.jpg",
    f"{DINING_DIR}/sip-n-snacks.jpg",
    f"{DINING_DIR}/tds.jpg",
    f"{DINING_DIR}/london-shakes.jpg",
    f"{DINING_DIR}/wow-chicken.jpg",
]
JUNK = {"magneto the mall", "store", "filter", "opening soon", "now open"}

FLOOR_MAP = {
    "upper basement": "ground",
    "ground floor": "ground",
    "first floor": "first",
    "second floor": "second",
    "third floor": "third",
}

FOOD_CUISINE = {
    "barbeque": "North Indian · Mughlai",
    "baskin": "Desserts · Bakery",
    "ccd": "Café · Continental",
    "corn": "Street Food · North Indian",
    "domino": "Italian · Pizza",
    "dosa": "South Indian",
    "haldiram": "Street Food · North Indian",
    "keventer": "Multi-Cuisine",
    "kfc": "Multi-Cuisine",
    "mcdonald": "Multi-Cuisine",
    "momos": "Chinese",
    "moti mahal": "North Indian · Mughlai",
    "pizza": "Italian · Pizza",
    "sandwich": "Multi-Cuisine",
    "sip n": "Multi-Cuisine",
    "shakes": "Desserts · Bakery",
    "wow chicken": "Multi-Cuisine",
    "tds": "Multi-Cuisine",
}


def ppt(slide, idx=1):
    return f"{PPT}/slide{slide:02d}_{idx}.jpg"


def media(path, cat, name):
    return get_or_create_file(path, cat, name)


def load_json():
    path = os.path.join(os.path.dirname(__file__), "..", "data", "official_site_tenants.json")
    path = os.path.abspath(path)
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def clean_name(name):
    n = re.sub(r"\s+", " ", name).strip()
    return n if n.lower() not in JUNK else None


def store_category(name):
    low = name.lower()
    if "pvr" in low or "cinema" in low:
        return "Entertainment", "second"
    if "spa" in low or "serenity" in low:
        return "Wellness", "second"
    if "offizo" in low or "conclave" in low or "studio" in low:
        return "Business", "third"
    if "timezone" in low or "doodle" in low or "jumpy" in low:
        return "Entertainment", "second"
    if "optical" in low:
        return "Optical", "ground"
    if any(k in low for k in ("adidas", "asics", "nike", "puma")):
        return "Sportswear", "first"
    if any(k in low for k in ("ajmal", "colorbar")):
        return "Beauty", "ground"
    if any(k in low for k in ("crocs", "bata")):
        return "Footwear", "ground"
    if "bazaar" in low or "smart" in low:
        return "Supermarket", "ground"
    if "downing" in low or "pub" in low:
        return "Dining & Nightlife", "ground"
    if "kid" in low or "klub" in low or "bonzai" in low:
        return "Kids", "first"
    return "Fashion & Lifestyle", "first"


def food_category(name):
    low = name.lower()
    if "ccd" in low or "coffee" in low:
        return "Cafe"
    if any(k in low for k in ("baskin", "shakes", "mukhwas")):
        return "Desserts"
    if any(k in low for k in ("kfc", "mcdonald", "domino", "wow", "sandwich", "sip")):
        return "Quick Bites"
    return "Dine-In"


def food_cuisine(name):
    low = name.lower()
    for key, val in FOOD_CUISINE.items():
        if key in low:
            return val
    return "Multi-Cuisine"


def store_tagline(name, category):
    """Short, brand-forward line for store cards (not generic placeholder)."""
    low = name.lower()
    snippets = {
        "adidas": "Performance sportswear & street style.",
        "asics": "Run farther. Move better.",
        "nike": "Innovation for every athlete.",
        "pvr": "Blockbusters on the big screen.",
        "smart bazaar": "Everyday essentials under one roof.",
        "fab india": "Ethnic craft meets contemporary design.",
        "homecentre": "Curated home décor & furnishings.",
        "crocs": "Comfort-first footwear for all ages.",
        "bata": "Trusted footwear since 1894.",
        "ajmal": "Luxury fragrances from the Middle East.",
        "colorbar": "Professional beauty & cosmetics.",
        "timezone": "Arcade thrills for the whole family.",
        "cloud 9 spa": "Restore balance. Renew yourself.",
        "serenity": "Tranquil spa rituals & wellness.",
        "10 downing": "Dining & nightlife on the ground floor.",
        "magneto offizo": "Premium workspaces at the mall.",
        "magneto conclave": "Business suites & meeting spaces.",
    }
    for key, line in snippets.items():
        if key in low:
            return line
    by_cat = {
        "Fashion & Lifestyle": f"Curated fashion at Magneto — discover {name}.",
        "Sportswear": "Athletic gear for training and everyday wear.",
        "Beauty": "Beauty, skincare, and self-care essentials.",
        "Footwear": "Step into style — premium footwear collection.",
        "Kids": "Playful fashion and fun for little ones.",
        "Wellness": "Relax, recharge, and restore.",
        "Entertainment": "Unforgettable experiences await.",
        "Optical": "Clear vision. Sharp style.",
        "Supermarket": "Shop smart. Save more.",
        "Dining & Nightlife": "Flavours and evenings to remember.",
        "Business": "Work where Raipur shops and dines.",
    }
    return by_cat.get(category, f"Now open at Magneto The Mall, Raipur.")


def food_description(name):
    low = name.lower()
    if "barbeque" in low:
        return "Live grills, unlimited starters, and festive dining at India's favourite BBQ destination."
    if "kfc" in low:
        return "Crispy fried chicken, burgers, and family buckets — quick, bold, and satisfying."
    if "mcdonald" in low:
        return "Global favourites, happy meals, and McCafé treats in the heart of the food court."
    if "domino" in low or "pizza" in low:
        return "Fresh-baked pizzas, sides, and desserts delivered hot from the oven."
    if "ccd" in low or "coffee" in low:
        return "Artisan coffee, snacks, and a relaxed café atmosphere."
    if "haldiram" in low:
        return "Classic Indian sweets, snacks, and thalis for every craving."
    if "baskin" in low:
        return "31 flavours of premium ice cream and indulgent desserts."
    if "subway" in low or "sandwich" in low:
        return "Build-your-own subs, salads, and fresh ingredients made to order."
    return f"{name} — flavourful dining at Magneto The Mall's food court, Raipur."


class Command(BaseCommand):
    help = "Seeds tenants from scraped magnetothemall.com JSON"

    def handle(self, *args, **options):
        data = load_json()
        stores_by_floor = data.get("stores_by_floor", {})
        floor_lookup = {}
        for floor_label, names in stores_by_floor.items():
            for n in names:
                c = clean_name(n)
                if c:
                    floor_lookup[c.lower()] = floor_label

        StoreBrand.objects.all().delete()
        store_logos = load_store_logos()
        order = 0
        for name in data.get("stores", []):
            clean = clean_name(name)
            if not clean:
                continue
            order += 1
            cat, default_floor = store_category(clean)
            floor_label = floor_lookup.get(clean.lower(), default_floor.replace("first", "First Floor").title())
            if "Floor" not in floor_label and "Basement" not in floor_label:
                floor_label = default_floor.replace("ground", "Ground Floor").replace("first", "First Floor").replace("second", "Second Floor").replace("third", "Third Floor")
            logo_path = resolve_store_logo(clean, store_logos)
            image_url = logo_path or media(STORE_GALLERY[(order - 1) % len(STORE_GALLERY)], "store_brands", f"official_{order}")
            StoreBrand.objects.create(
                name=clean,
                tagline=store_tagline(clean, cat),
                category=cat,
                floor=floor_label if isinstance(floor_label, str) and "Floor" in floor_label else "First Floor",
                image_url=image_url,
                size=(
                    "featured"
                    if order <= 6
                    else "wide"
                    if order % 9 == 5
                    else "normal"
                ),
                is_featured_slide=order <= 6,
                slide_description=f"Visit {clean} at Magneto The Mall on G.E. Road, Raipur.",
                slide_category=cat,
                order=order,
            )
        self.stdout.write(self.style.SUCCESS(f"  Store brands: {order}"))

        FoodZoneRestaurant.objects.all().delete()
        f_order = 0
        for name in data.get("food", []):
            clean = clean_name(name)
            if not clean:
                continue
            f_order += 1
            FoodZoneRestaurant.objects.create(
                name=clean.title() if clean.isupper() else clean,
                category=food_category(clean),
                cuisine=food_cuisine(clean),
                floor="Food Court",
                description=food_description(clean),
                image_url=media(food_image_path(clean), "food_zone", f"official_f_{f_order}"),
                open_time="11:00 AM – 10:00 PM",
                order=f_order,
            )
        self.stdout.write(self.style.SUCCESS(f"  Food outlets: {f_order}"))

        fun_names = [clean_name(n) for n in data.get("fun", []) if clean_name(n)]
        fun_names = [n for n in fun_names if n.upper() not in ("MAGNETO THE MALL", "STORE")]
        if not fun_names:
            fun_names = ["TIMEZONE", "JUMPY", "KOOL KIDZ", "KIDS CAR", "Doodle & Dandy"]

        hero = FunGamesHero.objects.first()
        fun_lead = (
            "For times to have adventure topped with fun, Magneto brings the gaming zone — "
            "TIMEZONE and more. Affordable experiences for all age groups, by Avinash Group."
        )
        fun_banner = get_or_create_file("/images/mall/fun-timezone-hero.jpg", "fun_games", "hero_banner")
        if hero:
            hero.kicker = "Fun & Games"
            hero.title = 'Play at <span class="fun-hero-title-accent">Magneto</span>'
            hero.lead = fun_lead
            hero.banner_image_url = fun_banner
            hero.show_banner_content = False
            hero.save()
        else:
            FunGamesHero.objects.create(
                kicker="Fun & Games",
                title='Play at <span class="fun-hero-title-accent">Magneto</span>',
                lead=fun_lead,
                banner_image_url=fun_banner,
                show_banner_content=False,
            )

        FunGamesStat.objects.all().delete()
        for i, (val, label) in enumerate([("TIMEZONE", "Gaming zone"), ("JUMPY", "Kids play"), ("5+", "Attractions")], 1):
            FunGamesStat.objects.create(value=val, label=label, order=i)

        FUN_ZONE_COPY = {
            "timezone": ("Arcade", "Classic cabinets, redemption prizes, and group challenges at Raipur's favourite arcade deck."),
            "jumpy": ("Kids Play", "Soft-play structures, trampolines, and toddler zones with trained attendants on every shift."),
            "kool kidz": ("Family", "Creative play corners and mini rides designed for younger shoppers between store hops."),
            "kids car": ("Rides", "Coin-operated rides and mini driving tracks — quick wins for little ones."),
            "doodle": ("Creative", "Art-led play stations and doodle walls for school-holiday creativity."),
        }

        FunGamesFeature.objects.all().delete()
        for i, name in enumerate(fun_names[:5], 1):
            low = name.lower()
            tag, blurb = "Gaming", f"Enjoy {name} at Magneto The Mall gaming zone, Raipur."
            for key, (zone_tag, zone_text) in FUN_ZONE_COPY.items():
                if key in low:
                    tag, blurb = zone_tag, zone_text
                    break
            fun_img = resolve_fun_photo(name) or FUN_GALLERY[(i - 1) % len(FUN_GALLERY)]
            FunGamesFeature.objects.create(
                title=name,
                tag=tag,
                text=blurb,
                image_url=media(fun_img, "fun_games", f"fun_{i}"),
                order=i,
            )

        FunGamesPass.objects.all().delete()
        for i, (tag, title, text) in enumerate(
            [
                ("Families", "Weekend Play Pass", "Reloadable credits for arcade, soft-play, and rides — one wristband for the whole group."),
                ("Celebrations", "Birthday Bash", "Reserved party bay, game host, cake table, and curated prize bundles for up to 20 guests."),
                ("Schools", "Holiday Passport", "Staggered arena entry, chaperone ratios, and bus-bay coordination for camps and school trips."),
            ],
            1,
        ):
            FunGamesPass.objects.create(tag=tag, title=title, text=text, order=i)

        story = FunGamesStory.objects.first()
        story_img = media(FUN_TIMEZONE, "fun_games", "story_split")
        story_fields = {
            "kicker": "Plan your visit",
            "title": "Gaming deck inside Magneto — not a separate venue",
            "text1": (
                "Timezone, Jumpy, and kids attractions sit on the same floor as dining and retail. "
                "Finish shopping, grab a bite, then head to the gaming zone without leaving the mall."
            ),
            "text2": (
                "Guest services can help with party bookings, school groups, and stroller-friendly routes "
                "from Grand Plaza escalators or the east parking bridge."
            ),
            "image_url": story_img,
        }
        if story:
            for k, v in story_fields.items():
                setattr(story, k, v)
            story.save()
        else:
            FunGamesStory.objects.create(**story_fields)

        FunGamesCta.objects.all().delete()
        banner = FunGamesBanner.objects.first()
        if banner:
            banner.kicker = "Inside the mall"
            banner.title = "Same roof as retail &amp; dining"
            banner.description = (
                "Enter from the Grand Plaza escalators or the east parking bridge. "
                "Strollers, shopping bags, and birthday parties welcome."
            )
            banner.save()
        else:
            FunGamesBanner.objects.create(
                kicker="Inside the mall",
                title="Same roof as retail &amp; dining",
                description=(
                    "Enter from the Grand Plaza escalators or the east parking bridge. "
                    "Strollers, shopping bags, and birthday parties welcome."
                ),
            )
        FunGamesCta.objects.create(
            title="Gaming zone at Magneto",
            text="Timezone, Jumpy, and kids attractions — plan your visit to the mall gaming deck.",
            btn_text="Contact guest services",
            btn_link="/contact",
        )
        self.stdout.write(self.style.SUCCESS(f"  Fun & Games: {len(fun_names)} zones"))

        guest = data.get("guestrooms_text", "")
        club_lead = (
            "Magneto Clubroom — guest rooms on the 3rd floor with 24×7 attendant service. "
            "Order from mall outlets, enjoy PVR, or party at 10 Downing Street Pub. "
            "Home away from home in the heart of Raipur."
        )
        if "9691922226" in guest:
            club_lead += " Book guest rooms: +91 96919 22226."

        ch = ClubroomHero.objects.first()
        if ch:
            ch.pill1 = "Magneto Clubroom · Hotel"
            ch.pill2 = "3rd Floor · Raipur"
            ch.title_prefix = "Guest rooms &"
            ch.title_glow = "hospitality"
            ch.lead = club_lead
            ch.btn1_text = "Book a room"
            ch.btn1_link = "tel:+919691922226"
            ch.btn2_text = "10 Downing Street"
            ch.btn2_link = "/food-zone"
            ch.save()
        else:
            ClubroomHero.objects.create(
                pill1="Magneto Clubroom · Hotel",
                pill2="3rd Floor · Raipur",
                title_prefix="Guest rooms &",
                title_glow="hospitality",
                lead=club_lead,
                btn1_text="Book a room",
                btn1_link="tel:+919691922226",
                btn2_text="10 Downing Street",
                btn2_link="/food-zone",
            )

        ClubroomMarqueeItem.objects.all().delete()
        for i, t in enumerate(["11 guest rooms", "24×7 attendant", "PVR & dining", "10 Downing Street Pub"], 1):
            ClubroomMarqueeItem.objects.create(text=t, order=i)

        ClubroomFeaturedHeader.objects.all().delete()
        ClubroomFeaturedHeader.objects.create(
            kicker="Magneto Guestroom",
            title="Hospitality for Raipur",
            lead="Comfortable stays with mall dining, movies, and nightlife at your doorstep.",
        )

        ClubroomFeaturedNight.objects.all().delete()
        featured_nights = [
            ("Guest Room", "Stay", "11 rooms on the 3rd floor — home away from home with 24×7 attendant service."),
            ("10 Downing Street", "Nightlife", "Pub and party venue inside Magneto The Mall — cocktails, music, and late nights."),
            ("Hotel Hyatt", "Business", "4-star business hotel by Saraf Group at Magneto — ideal for corporate visitors."),
        ]
        for i, (title, tag, desc) in enumerate(featured_nights, 1):
            ClubroomFeaturedNight.objects.create(
                title=title,
                tag=tag,
                description=desc,
                image_url=media(
                    clubroom_photo_for(title, CLUB_GALLERY[(i - 1) % len(CLUB_GALLERY)]),
                    "clubroom",
                    f"night_{i}",
                ),
                order=i,
            )

        ClubroomHighlightsHeader.objects.all().delete()
        ClubroomHighlightsHeader.objects.create(
            kicker="The standard",
            title="Comfort, service & mall access",
            lead="Three reasons guests choose Magneto Clubroom for stays, celebrations, and business visits in Raipur.",
        )

        ClubroomHighlight.objects.all().delete()
        for i, (t, d) in enumerate(
            [
                ("Book guest rooms", "Call +91 96919 22226 or email raj.kujur@magnetothemall.com for reservations."),
                ("Mall privileges", "Order from any food outlet, catch a PVR screening, and access mall events during your stay."),
                ("Business stays", "Ideal for visitors to Magneto Offizo and Conclave — walkable meetings and dining."),
            ],
            1,
        ):
            ClubroomHighlight.objects.create(
                title=t,
                text=d,
                image_url=media(CLUB_GALLERY[i % len(CLUB_GALLERY)], "clubroom_highlights", f"hl_{i}"),
                order=i,
            )

        ClubroomVenueSection.objects.all().delete()
        guest_section = ClubroomVenueSection.objects.create(
            kicker="Guest rooms",
            title="Pick your stay",
            lead="Comfortable rooms on the 3rd floor with attentive service and the full mall at your doorstep.",
            order=1,
        )
        guest_rooms = [
            ("Deluxe Room", "Comfort stay", "Spacious room with modern amenities — perfect for short business or leisure visits."),
            ("Executive Suite", "Premium", "Extra space and upgraded finishes for longer stays and small-group travel."),
        ]
        for i, (name, vibe, desc) in enumerate(guest_rooms, 1):
            ClubroomVenueItem.objects.create(
                section=guest_section,
                name=name,
                vibe=vibe,
                desc=desc,
                image_url=media(
                    clubroom_photo_for(name, CLUB_GALLERY[(i + 1) % len(CLUB_GALLERY)]),
                    "clubroom_venue",
                    f"guest_{i}",
                ),
                order=i,
            )

        venue_section = ClubroomVenueSection.objects.create(
            kicker="On property",
            title="Eat, drink & unwind",
            lead="From pub nights to fine dining — everything you need without leaving Magneto The Mall.",
            order=2,
        )
        venue_items = [
            ("10 Downing Street Pub", "Nightlife", "Signature cocktails, live energy, and private party bookings inside the mall."),
            ("PVR Cinemas", "Entertainment", "Blockbusters on your schedule — steps from your guest room."),
        ]
        for i, (name, vibe, desc) in enumerate(venue_items, 1):
            ClubroomVenueItem.objects.create(
                section=venue_section,
                name=name,
                vibe=vibe,
                desc=desc,
                image_url=media(
                    clubroom_photo_for(name, CLUB_GALLERY[(i + 3) % len(CLUB_GALLERY)]),
                    "clubroom_venue",
                    f"venue_{i}",
                ),
                order=i,
            )

        ClubroomCta.objects.all().delete()
        ClubroomCta.objects.create(
            title="Reserve Magneto Clubroom",
            text="Guest room bookings and corporate stay enquiries welcome.",
            btn_text="Contact us",
            btn_link="/contact",
        )
        self.stdout.write(self.style.SUCCESS("  Clubroom (official guestrooms)"))

        MallMapStore.objects.all().delete()
        m_order = 0
        for floor_label, names in stores_by_floor.items():
            fid = FLOOR_MAP.get(floor_label.lower(), "ground")
            block = 0
            for name in names:
                clean = clean_name(name)
                if not clean:
                    continue
                m_order += 1
                cat, _ = store_category(clean)
                zone = mall_map_zone_for(clean, cat)
                icon = {
                    "food": "utensils",
                    "gaming": "game",
                    "beauty": "spa",
                    "services": "bank",
                }.get(zone, "bag")
                MallMapStore.objects.create(
                    id_code=f"{fid}-{m_order:03d}",
                    name=clean,
                    category=cat,
                    floor_id=fid,
                    block_index=block,
                    description=f"{clean} on {floor_label}, Magneto The Mall.",
                    icon=icon,
                    zone=zone,
                    popular=m_order <= 8,
                    order=m_order,
                )
                block += 1
        self.stdout.write(self.style.SUCCESS(f"  Mall map pins: {m_order}"))
        self.stdout.write(self.style.SUCCESS("Official scraped seed complete."))


def run(stdout, style, **options):
    cmd = Command()
    cmd.stdout = stdout
    cmd.style = style
    cmd.handle(**options)
