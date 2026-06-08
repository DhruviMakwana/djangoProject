"""Populate hero banner_image_url from site assets when the admin field is empty."""
from magneto_app.mall_photos import ATRIUM_PVR, EXTERIOR, FUN_TIMEZONE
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
    ServiceHero,
    StoreHero,
)

PPT = "/images/ppt"
OFFICIAL = "/images/official"
FOOD_ZONE_BANNER = f"{PPT}/slide08_1.jpg"
EVENTS_BANNER = f"{PPT}/slide09_1.jpg"
STORE_BANNER = "/images/mall/stores-nykaa-blackberrys.jpg"
OFFICES_BANNER = f"{OFFICIAL}/offices-gallery-07.jpg"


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


def ensure_demo_page_banners(stdout, style):
    """Keep each page on its own demo banner image (food slide08 ≠ events slide09)."""
    updates = [
        (FoodZoneHero, FOOD_ZONE_BANNER, "food_zone", "ppt_food_banner", "Food Zone -> slide08"),
        (EventHero, EVENTS_BANNER, "events", "ppt_events_banner", None),
        (StoreHero, STORE_BANNER, "store", "mall_store_banner", None),
        (FunGamesHero, FUN_TIMEZONE, "fun_games", "hero_banner", "Fun & Games banner"),
        (OfficesHero, OFFICES_BANNER, "offices", "hero_bg", "Offices banner"),
    ]
    for model, path, category, name, log in updates:
        hero = model.objects.first()
        if not hero:
            continue
        hero.banner_image_url = _media(path, category, name)
        hero.save(update_fields=["banner_image_url"])
        if log:
            stdout.write(f"  {log}")


def backfill_hero_banners(stdout, style):
    """Set banner_image_url on heroes that have no upload yet (CMS becomes source of truth)."""
    rows = [
        (MovieHero, ATRIUM_PVR, "movies", "hero_banner"),
        (AboutHero, f"{EXTERIOR.replace('.jpg', '-hero.jpg')}", "about", "hero_banner"),
        (ContactHero, "/images/contact-v2-hero.jpg", "contact", "hero_banner"),
        (ServiceHero, "/images/mall/corridor-crossword.jpg", "services", "hero_banner"),
        (ClubroomHero, f"{OFFICIAL}/clubroom-banner.jpg", "clubroom", "hero_banner"),
        (EventHero, EVENTS_BANNER, "events", "hero_banner"),
        (FoodZoneHero, FOOD_ZONE_BANNER, "food_zone", "ppt_food_banner"),
        (FunGamesHero, FUN_TIMEZONE, "fun_games", "hero_banner"),
        (OfficesHero, OFFICES_BANNER, "offices", "hero_bg"),
        (StoreHero, STORE_BANNER, "store", "mall_store_banner"),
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
