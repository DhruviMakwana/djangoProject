"""Populate hero banner_image_url from site assets when the admin field is empty."""
from magneto_app.mall_photos import ATRIUM_PVR, EXTERIOR, FUN_TIMEZONE, HOME_HERO_1
from magneto_app.seed_utils import get_or_create_file
from magneto_app.models import (
    AboutHero,
    ClubroomHero,
    ContactHero,
    EventHero,
    FoodZoneHero,
    FunGamesHero,
    MovieHero,
    OfficesHero,
    PageBannerSlide,
    ServiceHero,
    StoreHero,
)

PPT = "/images/ppt"
OFFICIAL = "/images/official"
# PPT slide07 = Culinary Experience (chef); slide08 = Jewellery Experience (store)
FOOD_ZONE_BANNER = f"{PPT}/slide07_1.png"
STORE_BANNER = f"{PPT}/slide08_1.jpg"
EVENTS_BANNER = f"{PPT}/slide09_1.jpg"
OFFICES_BANNER = f"{OFFICIAL}/offices-gallery-08.jpg"
MALL_EXTERIOR_HERO = HOME_HERO_1


def _media(path, category, name):
    return get_or_create_file(path, category, name)


def _set_banner(hero, public_path, category, name, force=False):
    if not hero:
        return False
    if hero.banner_image_url and not force:
        return False
    hero.banner_image_url = _media(public_path, category, name)
    hero.save(update_fields=["banner_image_url"])
    return True


def ensure_page_banner_slides(stdout, style):
    """Extra banner slides (hero banner_image_url is always slide 1)."""
    demo = [
        ("store", f"{PPT}/slide08_2.jpg", "slide08_2", "Jewellery experience at Magneto The Mall", 1),
        ("store", f"{OFFICIAL}/store-shopping-banner.jpg", "store_shopping_banner", "Shopping at Magneto The Mall", 2),
        ("food_zone", f"{PPT}/slide07_2.jpg", "slide07_2", "Dining at Magneto The Mall", 1),
        ("events", f"{PPT}/slide09_2.jpg", "slide09_2", "Events at Magneto The Mall", 1),
        ("fun_games", "/images/mall/fun-kids-car.jpg", "fun_kids_car", "Fun and games at Magneto The Mall", 1),
        ("clubroom", f"{OFFICIAL}/clubroom-banner.jpg", "clubroom_banner_2", "Office and Space at Magneto The Mall", 1),
    ]
    created = 0
    for page, path, name, alt, order in demo:
        img = _media(path, f"banner_{page}", name)
        if not img:
            continue
        _, was_created = PageBannerSlide.objects.get_or_create(
            page=page,
            order=order,
            defaults={"image_url": img, "alt_text": alt},
        )
        if was_created:
            created += 1
    if created:
        stdout.write(style.SUCCESS(f"  Page banner slides seeded ({created})"))


def ensure_demo_page_banners(stdout, style):
    """Keep each page on its own PPT banner (food slide07 ≠ store slide08 ≠ events slide09)."""
    updates = [
        (FoodZoneHero, FOOD_ZONE_BANNER, "food_zone", "slide07_1", "Food Zone -> slide07 culinary", True),
        (EventHero, EVENTS_BANNER, "events", "ppt_events_banner", None, False),
        (StoreHero, STORE_BANNER, "store", "slide08_1", "Store -> slide08 jewellery", True),
        (FunGamesHero, FUN_TIMEZONE, "fun_games", "hero_banner", "Fun & Games banner", False),
        (OfficesHero, OFFICES_BANNER, "offices", "hero_bg", "Offices banner", False),
        (AboutHero, MALL_EXTERIOR_HERO, "about", "exterior_dusk_hero", "About -> mall exterior", False),
        (ContactHero, MALL_EXTERIOR_HERO, "contact", "exterior_dusk_hero", "Contact -> mall exterior", False),
    ]
    for model, path, category, name, log, image_only in updates:
        hero = model.objects.first()
        if not hero:
            continue
        hero.banner_image_url = _media(path, category, name)
        fields = ["banner_image_url"]
        if image_only:
            hero.show_banner_content = False
            fields.append("show_banner_content")
            if hasattr(hero, "image_url"):
                hero.image_url = hero.banner_image_url
                fields.append("image_url")
        hero.save(update_fields=fields)
        if log:
            stdout.write(f"  {log}")


def backfill_hero_banners(stdout, style):
    """Set banner_image_url on heroes that have no upload yet (CMS becomes source of truth)."""
    rows = [
        (MovieHero, ATRIUM_PVR, "movies", "hero_banner"),
        (AboutHero, MALL_EXTERIOR_HERO, "about", "exterior_dusk_hero"),
        (ContactHero, MALL_EXTERIOR_HERO, "contact", "exterior_dusk_hero"),
        (ServiceHero, "/images/mall/corridor-crossword.jpg", "services", "hero_banner"),
        (ClubroomHero, f"{OFFICIAL}/clubroom-banner.jpg", "clubroom", "hero_banner"),
        (EventHero, EVENTS_BANNER, "events", "hero_banner"),
        (FoodZoneHero, FOOD_ZONE_BANNER, "food_zone", "ppt_food_banner"),
        (FunGamesHero, FUN_TIMEZONE, "fun_games", "hero_banner"),
        (OfficesHero, OFFICES_BANNER, "offices", "hero_bg"),
        (StoreHero, STORE_BANNER, "store", "slide08_1"),
    ]
    updated = 0
    for model, path, category, name in rows:
        hero = model.objects.first()
        if _set_banner(hero, path, category, name):
            updated += 1
            stdout.write(f"  Banner set: {model.__name__}")
    if updated:
        stdout.write(style.SUCCESS(f"  Hero banners backfilled ({updated})"))
    else:
        stdout.write("  Hero banners: all already set in admin")


def ensure_movie_hero_fields(stdout, style):
    """Keep movie hero copy + formats aligned with the live movies page."""
    mh = MovieHero.objects.first()
    if not mh:
        return
    changed = False
    if not mh.banner_image_url:
        mh.banner_image_url = _media(ATRIUM_PVR, "movies", "hero_banner")
        changed = True
    if not mh.formats:
        mh.formats = "IMAX, 4DX, Dolby Atmos"
        changed = True
    if changed:
        mh.save()
        stdout.write(style.SUCCESS("  Movie hero banner + formats synced"))
