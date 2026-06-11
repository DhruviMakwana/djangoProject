"""Official Magneto Mall CMS content — used by `python manage.py seed_site`."""
import os

from magneto_app.mall_photos import (
    ATRIUM_MULTI,
    ATRIUM_PVR,
    EXPERIENCE_POOL,
    FOOD_COURT,
    FOOD_KFC,
    FOOD_SHAKES_MOMOS,
    HOME_HERO_1,
    HOME_HERO_2,
    HOME_HERO_3,
    STORE_POOL,
    STORES_LIFESTYLE,
    STORES_NYKAA,
    STORES_SUNGLASS,
    STORES_USPOLO,
)
from magneto_app.seed_hero_banners import (
    backfill_hero_banners,
    ensure_demo_page_banners,
    ensure_movie_hero_fields,
)
from magneto_app.seed_utils import get_or_create_file
from magneto_app.models import (
    HeroSectionHome,
    IconicBoutiqueSection,
    IconicBoutiqueBrand,
    ExtraordinaryExperience,
    DiningSection,
    DiningSpot,
    StoreHero,
    StoreBrand,
    FoodZoneHero,
    FoodZoneRestaurant,
    MovieHero,
    Movie,
    MovieExperience,
    MovieCategorySection,
    MovieCta,
    ContactReachInfo,
    MallMapStore,
    HomeEventsSection,
)

PPT = "/images/ppt"
FOOD_ZONE_BANNER = f"{PPT}/slide07_1.png"
STORE_BANNER = f"{PPT}/slide08_1.jpg"
OFFICIAL = "/images/official"

MOVIE_POSTERS = {
    "Hai Jawani Toh Ishq Hona Hai": "/images/movies/hai-jawani.jpg",
    "Peddi": "/images/movies/peddi.jpg",
    "He-Man and The Masters of The Universe": "/images/movies/heman.jpg",
    "Bandar": "/images/movies/bandar.jpg",
    "Pati Patni Aur Woh": "/images/movies/pati-patni-aur-woh.jpg",
    "Krishnavataram": "/images/movies/krishnavataram.jpg",
    "Chand Mera Dil": "/images/movies/chand-mera-dil.jpg",
    "Bhoot Bangla": "/images/movies/bhoot-bangla.jpg",
    "Obsession": "/images/movies/obsession.jpg",
    "BTS World Tour 'Arirang' in Busan: Live Viewing": "/images/movies/bts-arirang.jpg",
    "Mayaru Bhauji 2": "/images/movies/mayaru-bhauji-2.jpg",
    "Dilwala": "/images/movies/dilwala.jpg",
}

STORE_BRANDS = [
    ("Nike", "Sportswear", "Ground Floor", "India's favourite sportswear destination.", 8, 1, 1),
    ("Adidas", "Sportswear", "Ground Floor", "Performance footwear and athleisure.", 8, 1, 2),
    ("Westside", "Fashion", "First Floor", "Trend-led fashion for the whole family.", 9, 1, 3),
    ("Pantaloons", "Fashion", "First Floor", "Affordable fashion and lifestyle.", 9, 1, 4),
    ("Tommy Hilfiger", "Premium Fashion", "First Floor", "American premium style.", 10, 2, 5),
    ("Marks & Spencer", "Fashion", "First Floor", "Quality fashion and lingerie.", 10, 1, 6),
    ("Lifestyle", "Department Store", "First Floor", "Home of India's 100th Lifestyle store.", 10, 1, 7),
    ("Nykaa", "Beauty", "Ground Floor", "Beauty, skincare, and wellness.", 10, 3, 8),
    ("Puma", "Sportswear", "Ground Floor", "Sport-inspired street style.", 8, 1, 9),
    ("Levi's", "Denim", "First Floor", "Iconic denim and casual wear.", 9, 1, 10),
    ("Raymond", "Menswear", "First Floor", "Fine fabrics and menswear.", 10, 2, 11),
    ("Reliance Digital", "Electronics", "Ground Floor", "Consumer electronics and gadgets.", 6, 1, 12),
]

FOOD_OUTLETS = [
    ("Barbeque Nation", "Dine-In", "North Indian · Mughlai", "Food Court", "Live grills and unlimited starters.", 16, 3, 1),
    ("McDonald's", "Quick Bites", "Multi-Cuisine", "Food Court", "World-famous burgers and family meals.", 17, 2, 2),
    ("KFC", "Quick Bites", "Multi-Cuisine", "Food Court", "Signature fried chicken and buckets.", 17, 3, 3),
    ("Domino's", "Dine-In", "Italian · Pizza", "Food Court", "Pizzas delivered fresh and hot.", 17, 4, 4),
    ("Subway", "Quick Bites", "Multi-Cuisine", "Food Court", "Build-your-own subs and salads.", 18, 3, 5),
    ("Pizza Hut", "Dine-In", "Italian · Pizza", "Food Court", "Pizzas, pasta, and sides.", 18, 4, 6),
    ("Cafe Coffee Day", "Cafe", "Café · Continental", "Ground Floor", "India's favourite coffee hangout.", 19, 2, 7),
    ("Haldiram's", "Quick Bites", "Street Food · North Indian", "Food Court", "Snacks, sweets, and quick meals.", 19, 4, 8),
]


def ppt(slide, idx=1):
    frontend_public = os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..", "..", "Frontend", "public")
    )
    for ext in (".png", ".jpg", ".jpeg"):
        rel = f"{PPT}/slide{slide:02d}_{idx}{ext if ext != '.jpeg' else '.jpg'}"
        full = os.path.join(frontend_public, rel.lstrip("/"))
        if os.path.isfile(full):
            return rel
    return f"{PPT}/slide{slide:02d}_{idx}.jpg"


def media(path, cat, name):
    return get_or_create_file(path, cat, name)


def apply_official_cms(stdout, style):
    """Home, store, food zone, movies, contact reach info, and mall map fallbacks."""
    hero = HeroSectionHome.objects.first()
    banner1 = media(HOME_HERO_1, "hero", "mall_home_banner_1")
    banner2 = media(HOME_HERO_2, "hero", "mall_home_banner_2")
    banner3 = media(HOME_HERO_3, "hero", "mall_home_banner_3")
    fields = {
        "tagline": "Central India's International Mall",
        "title": "Magneto The Mall <br /> Raipur",
        "subtitle": (
            "Avinash Magneto The Mall on G.E. Road brings 120+ national and international brands, "
            "PVR Cinemas, a vibrant food court, and family entertainment across 10.35 lakh sq. ft. "
            "Open daily 11:00 AM – 10:00 PM."
        ),
        "btn1_text": "Explore stores",
        "btn1_link": "/store",
        "btn2_text": "Plan your visit",
        "btn2_link": "/contact",
        "stat1_number": "120+",
        "stat1_label": "Brands",
        "stat2_number": "6",
        "stat2_label": "Floors",
        "stat3_number": "10.35L",
        "stat3_label": "Sq ft",
        "image1_url": banner1,
        "image2_url": banner2,
        "image3_url": banner3,
    }
    if hero:
        for key, value in fields.items():
            setattr(hero, key, value)
        hero.save()
    else:
        HeroSectionHome.objects.create(**fields)
    stdout.write(style.SUCCESS("  Home hero + stats"))

    iconic_section = IconicBoutiqueSection.objects.first()
    if not iconic_section:
        iconic_section = IconicBoutiqueSection.objects.create()
    iconic_section.tag = "Premium Retail"
    iconic_section.title = "Host to Central India's Finest Brands"
    iconic_section.subtitle = (
        "Global sportswear, beauty leaders, and lifestyle icons — Magneto curates the brands "
        "Raipur shops first, under one landmark roof on G.E. Road."
    )
    iconic_section.save()

    IconicBoutiqueBrand.objects.all().delete()
    flagship_brands = [
        (
            "Lifestyle",
            "Fashion & Home",
            "India's landmark Lifestyle destination — fashion, home, and seasonal edits across a flagship floor plate.",
            STORES_LIFESTYLE,
            1,
        ),
        (
            "Nykaa",
            "Beauty",
            "Premium beauty, skincare, and fragrance — India's beauty leader in a dedicated boutique setting.",
            STORES_NYKAA,
            2,
        ),
        (
            "Sunglass Hut",
            "Eyewear",
            "International eyewear and sun styles — curated labels for every look, every season.",
            STORES_SUNGLASS,
            3,
        ),
        (
            "US Polo Assn.",
            "Sportswear",
            "American sportswear heritage — polos, denim, and casual classics for the whole family.",
            STORES_USPOLO,
            4,
        ),
    ]
    for name, cat, desc, img_path, order in flagship_brands:
        IconicBoutiqueBrand.objects.create(
            name=name,
            category=cat,
            description=desc,
            image_url=media(img_path, "brands", f"flagship_{order}"),
            font_family="Arial, sans-serif",
            letter_spacing="0.5px",
            font_weight="800",
            font_style="normal",
            order=order,
        )

    for i, exp in enumerate(ExtraordinaryExperience.objects.order_by("order")[:3], 0):
        exp.image_url = media(EXPERIENCE_POOL[i % len(EXPERIENCE_POOL)], "experiences", f"official_exp_{i}")
        exp.save()

    ds = DiningSection.objects.first()
    if ds:
        ds.title = "Food Court <span>& Dining</span>"
        ds.subtitle = "Barbeque Nation, McDonald's, KFC, Domino's, Subway, and more — flavours for every craving."
        ds.save()

    DiningSpot.objects.all().delete()
    DINING = "/images/dining"
    dining_spots = [
        ("Barbeque Nation", "Dine-In", "Live grills and festive dining.", f"{DINING}/barbeque-nation.jpg", 1),
        ("McDonald's", "Quick Bites", "Family favourites and happy meals.", f"{DINING}/mcdonalds.jpg", 2),
        ("KFC", "Quick Bites", "Crispy chicken and buckets to share.", f"{DINING}/kfc.jpg", 3),
        ("Domino's", "Quick Bites", "Pizzas fresh from the oven.", f"{DINING}/dominos.jpg", 4),
        ("Cafe Coffee Day", "Café", "Coffee breaks between shopping sprees.", f"{DINING}/cafe-coffee-day.jpg", 5),
        ("Subway", "Quick Bites", "Fresh subs made your way.", f"{DINING}/subway.jpg", 6),
    ]
    for title, tag, desc, img_path, order in dining_spots:
        DiningSpot.objects.create(
            title=title,
            tag=tag,
            description=desc,
            image_url=media(img_path, "dining", title.replace(" ", "_")),
            link="/food-zone",
            order=order,
        )
    stdout.write(style.SUCCESS("  Home dining carousel"))

    store_banner = media(STORE_BANNER, "store", "slide08_1")
    sh = StoreHero.objects.first()
    store_fields = {
        "tagline": "Luxury Experience",
        "title": "Where high-street elegance <br /><em>meets premium retail</em>",
        "description": (
            "From Lacoste and Tommy Hilfiger to Nykaa Luxe and Lifestyle — "
            "Magneto offers an elevated experience tailored for the discerning shopper."
        ),
        "stat1_num": "120+",
        "stat1_label": "Brands",
        "stat2_num": "6",
        "stat2_label": "Floors",
        "stat3_num": "150+",
        "stat3_label": "Outlets",
        "banner_image_url": store_banner,
        "show_banner_content": True,
    }
    if sh:
        for key, value in store_fields.items():
            setattr(sh, key, value)
        sh.save()
    else:
        StoreHero.objects.create(**store_fields)

    if StoreBrand.objects.count() == 0:
        for name, cat, floor, tagline, slide, idx, order in STORE_BRANDS:
            img = ppt(slide, idx)
            StoreBrand.objects.create(
                name=name,
                tagline=tagline,
                category=cat,
                floor=floor,
                image_url=media(img, "store_brands", name),
                size="featured" if order <= 3 else "normal",
                is_featured_slide=order <= 3,
                slide_description=tagline,
                slide_category=cat,
                order=order,
            )
        stdout.write(style.SUCCESS(f"  Store brands (fallback): {len(STORE_BRANDS)}"))
    else:
        stdout.write(f"  Store brands: kept {StoreBrand.objects.count()} existing")

    fz = FoodZoneHero.objects.first()
    food_banner = media(FOOD_ZONE_BANNER, "food_zone", "slide07_1")
    fz_fields = {
        "tagline": "Food Court & Dining",
        "title": "Flavours from <span>every corner</span>",
        "description": (
            "30,000 sq ft food court with Indian, Chinese, Italian, and global favourites — "
            "from Barbeque Nation to McDonald's, KFC, Domino's, and Subway."
        ),
        "image_url": food_banner,
        "banner_image_url": food_banner,
        "stat1_num": "20+",
        "stat1_label": "Outlets",
        "stat2_num": "5+",
        "stat2_label": "Cuisines",
        "stat3_num": "11 AM",
        "stat3_label": "– 10 PM daily",
        "show_banner_content": False,
    }
    if fz:
        for key, value in fz_fields.items():
            setattr(fz, key, value)
        fz.save()
    else:
        FoodZoneHero.objects.create(**fz_fields)

    if FoodZoneRestaurant.objects.count() == 0:
        for name, cat, cuisine, floor, desc, slide, idx, order in FOOD_OUTLETS:
            img = ppt(slide, idx)
            FoodZoneRestaurant.objects.create(
                name=name,
                category=cat,
                cuisine=cuisine,
                floor=floor,
                description=desc,
                image_url=media(img, "food_zone", name),
                open_time="11:00 AM – 10:00 PM",
                order=order,
            )
        stdout.write(style.SUCCESS(f"  Food outlets (fallback): {len(FOOD_OUTLETS)}"))
    else:
        stdout.write(f"  Food outlets: kept {FoodZoneRestaurant.objects.count()} existing")

    movie_banner = media(ATRIUM_PVR, "movies", "hero_banner")
    mh = MovieHero.objects.first()
    movie_hero = {
        "eyebrow": "PVR Cinemas",
        "title": "Movies at <span>Magneto</span>",
        "lead": (
            "4-screen PVR multiplex on the 2nd floor — modern sound, recliner seating, "
            "and the best of Bollywood and Hollywood. Book on BookMyShow or at the box office."
        ),
        "formats": "IMAX, 4DX, Dolby Atmos",
        "stat1_num": "4",
        "stat1_label": "Screens",
        "stat2_num": "PVR",
        "stat2_label": "Multiplex",
        "stat3_num": "2nd",
        "stat3_label": "Floor",
        "banner_image_url": movie_banner,
        "show_banner_content": True,
    }
    if mh:
        for key, value in movie_hero.items():
            setattr(mh, key, value)
        mh.save()
    else:
        MovieHero.objects.create(**movie_hero)

    Movie.objects.all().delete()
    MovieExperience.objects.all().delete()
    MovieCategorySection.objects.all().delete()

    for section in [
        {
            "slug": "now-showing",
            "eyebrow": "PVR Magneto Mall",
            "title": "Latest movies now running",
            "lead": "Current Bollywood and Hollywood releases on all four PVR screens — updated via BookMyShow.",
            "use_band": False,
            "order": 1,
        },
    ]:
        MovieCategorySection.objects.create(**section)

    for title, genre, rating, duration, category, img, order, spotlight in [
        (
            "Hai Jawani Toh Ishq Hona Hai",
            "Romance · Comedy · Hindi",
            "UA16+",
            "2h 30m",
            "now-showing",
            MOVIE_POSTERS["Hai Jawani Toh Ishq Hona Hai"],
            1,
            True,
        ),
        (
            "Peddi",
            "Sports · Drama · Telugu · Hindi",
            "UA16+",
            "2h 20m",
            "now-showing",
            MOVIE_POSTERS["Peddi"],
            2,
            False,
        ),
        (
            "He-Man and The Masters of The Universe",
            "Action · Fantasy · English · Hindi",
            "UA16+",
            "2h 21m",
            "now-showing",
            MOVIE_POSTERS["He-Man and The Masters of The Universe"],
            3,
            False,
        ),
        (
            "Bandar",
            "Comedy · Drama · Hindi",
            "A",
            "2h 10m",
            "now-showing",
            MOVIE_POSTERS["Bandar"],
            4,
            False,
        ),
        (
            "Pati Patni Aur Woh",
            "Comedy · Romance · Hindi",
            "UA16+",
            "2h 05m",
            "now-showing",
            MOVIE_POSTERS["Pati Patni Aur Woh"],
            5,
            False,
        ),
        (
            "Krishnavataram",
            "Mythological · Drama · Hindi · Telugu",
            "UA",
            "2h 30m",
            "now-showing",
            MOVIE_POSTERS["Krishnavataram"],
            6,
            False,
        ),
        (
            "Chand Mera Dil",
            "Romance · Hindi",
            "UA",
            "2h 00m",
            "now-showing",
            MOVIE_POSTERS["Chand Mera Dil"],
            7,
            False,
        ),
        (
            "Bhoot Bangla",
            "Horror · Comedy · Hindi",
            "UA",
            "2h 15m",
            "now-showing",
            MOVIE_POSTERS["Bhoot Bangla"],
            8,
            False,
        ),
        (
            "Obsession",
            "Thriller · English",
            "A",
            "1h 45m",
            "now-showing",
            MOVIE_POSTERS["Obsession"],
            9,
            False,
        ),
        (
            "BTS World Tour 'Arirang' in Busan: Live Viewing",
            "Concert · Korean",
            "UA13+",
            "3h 00m",
            "now-showing",
            MOVIE_POSTERS["BTS World Tour 'Arirang' in Busan: Live Viewing"],
            10,
            False,
        ),
        (
            "Mayaru Bhauji 2",
            "Comedy · Chattisgarhi",
            "UA13+",
            "2h 10m",
            "now-showing",
            MOVIE_POSTERS["Mayaru Bhauji 2"],
            11,
            False,
        ),
        (
            "Dilwala",
            "Romance · Hindi",
            "UA",
            "2h 05m",
            "now-showing",
            MOVIE_POSTERS["Dilwala"],
            12,
            False,
        ),
    ]:
        Movie.objects.create(
            title=title,
            genre=genre,
            rating=rating,
            duration=duration,
            times="",
            synopsis="Now screening at PVR Magneto Mall, Raipur. Book tickets on BookMyShow — showtimes update live on their site.",
            category=category,
            poster_url=media(img, "movies", f"movie_{order}"),
            is_spotlight=spotlight,
            order=order,
        )
    stdout.write(style.SUCCESS("  Movies: 12 now-showing titles + PVR experience"))

    for exp_title, exp_text, exp_icon, exp_order in [
        (
            "PVR Magneto Mall",
            "2nd floor, G.E. Road, Raipur 492001. Wheelchair accessible. Parking at Magneto multilevel bays.",
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V8a2 2 0 00-2-2H6a2 2 0 00-2 2v9a2 2 0 002 2z"/></svg>',
            1,
        ),
        (
            "Recliner seating",
            "Comfortable powered recliners across premium screens for a relaxed movie experience.",
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16M3 21h18M7 10h10M7 14h10"/></svg>',
            2,
        ),
        (
            "Dolby Atmos sound",
            "Immersive spatial audio that places you at the heart of every scene.",
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 18v-6a9 9 0 0118 0v6M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/></svg>',
            3,
        ),
        (
            "Book on BookMyShow",
            "Live showtimes, seat maps, and secure checkout — redirect straight to PVR Magneto Mall on BookMyShow.",
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/></svg>',
            4,
        ),
    ]:
        MovieExperience.objects.create(title=exp_title, text=exp_text, icon_svg=exp_icon, order=exp_order)

    bms = "https://in.bookmyshow.com/cinemas/raipur/pvr-magneto-mall-raipur/buytickets/PMRM"
    cta, _ = MovieCta.objects.get_or_create(
        pk=1,
        defaults={
            "kicker": "PVR Raipur",
            "title": "Book on BookMyShow",
            "text": "Showtimes change daily — book directly on BookMyShow for PVR Magneto Mall.",
            "btn_text": "Book on BookMyShow",
            "btn_link": bms,
        },
    )
    cta.kicker = "PVR Raipur"
    cta.title = "Book on BookMyShow"
    cta.text = "Showtimes change daily — book directly on BookMyShow for PVR Magneto Mall."
    cta.btn_text = "Book on BookMyShow"
    cta.btn_link = bms
    cta.save()

    reach = ContactReachInfo.objects.first()
    if reach:
        reach.address = (
            "NH 53, Great Eastern Rd, beside Signature Homes 2, Jivan Vihar, "
            "Labhandih, Raipur, Chhattisgarh 492001"
        )
        reach.phone = "07712259301"
        reach.email = "info@magnetothemall.com"
        reach.map_iframe_src = "https://maps.google.com/maps?q=21.2408168,81.6842606&hl=en&z=17&output=embed"
        reach.map_lead = "Open in Google Maps for turn-by-turn directions to Magneto The Mall on G.E. Road."
        reach.save()

    if MallMapStore.objects.count() == 0:
        floor_map = {"Ground Floor": "ground", "First Floor": "first", "Second Floor": "second", "Food Court": "ground"}
        for order, (name, cat, floor, *_rest) in enumerate(STORE_BRANDS[:8], 1):
            fid = floor_map.get(floor, "ground")
            MallMapStore.objects.create(
                id_code=f"{fid}-{order:02d}",
                name=name,
                category=cat,
                floor_id=fid,
                block_index=order - 1,
                description=f"Find {name} at Magneto The Mall, Raipur.",
                icon="bag",
                zone="retail",
                popular=order <= 3,
                order=order,
            )
        stdout.write(style.SUCCESS("  Mall map (fallback pins)"))
    else:
        stdout.write(f"  Mall map: kept {MallMapStore.objects.count()} pins")

    if not HomeEventsSection.objects.exists():
        HomeEventsSection.objects.create()
        stdout.write(style.SUCCESS("  Home events section header"))

    ensure_movie_hero_fields(stdout, style)
    backfill_hero_banners(stdout, style)
    ensure_demo_page_banners(stdout, style)
