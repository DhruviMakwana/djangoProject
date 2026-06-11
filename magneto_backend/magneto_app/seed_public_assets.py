"""
Copy bundled Frontend/public assets into Django media on every seed_site run.

Other developers and servers do not need the original PPT file — images live in
Frontend/public/images/ppt and are copied into media/uploads/ with stable paths.
"""
from magneto_app.models import (
    AboutHero,
    AboutSplitSection,
    ContactHero,
    FeaturedEvent,
    FoodZoneHero,
    StoreHero,
    UpcomingEvent,
)
from magneto_app.mall_photos import ATRIUM_MULTI, EXTERIOR, HOME_HERO_1
from magneto_app.seed_utils import get_or_create_file

PPT = "/images/ppt"

# Hero banners — must match seed_hero_banners.ensure_demo_page_banners
HERO_ASSETS = [
    (FoodZoneHero, f"{PPT}/slide07_1.png", "food_zone", "slide07_1", ("banner_image_url", "image_url"), False),
    (StoreHero, f"{PPT}/slide08_1.jpg", "store", "slide08_1", ("banner_image_url",), False),
    (AboutHero, HOME_HERO_1, "about", "exterior_dusk_hero", ("banner_image_url",), False),
    (ContactHero, HOME_HERO_1, "contact", "exterior_dusk_hero", ("banner_image_url",), False),
]

# Upcoming events — fixed PPT / mall photos (order matches seed_presentation)
UPCOMING_EVENT_ASSETS = [
    ("Exhibitions & In-House Events", f"{PPT}/slide14_2.jpg"),
    ("Brand Meet-Up", f"{PPT}/slide17_2.jpg"),
    ("Cultural Engagement", f"{PPT}/slide19_1.jpg"),
    ("Atrium Décor", "/images/mall/atrium-multilevel-hero.jpg"),
    ("CSR Activities", f"{PPT}/slide18_4.jpg"),
    ("Community & Collaborations", f"{PPT}/slide14_3.jpg"),
]

FEATURED_EVENT_ASSET = f"{PPT}/slide13_2.jpg"

ABOUT_SPLIT_ASSETS = [
    (1, EXTERIOR, "split_1"),
    (2, ATRIUM_MULTI, "split_2"),
]


def _copy(path, category, name):
    return get_or_create_file(path, category, name)


def sync_public_assets(stdout, style):
    """Re-copy public images into media and refresh CMS file fields."""
    updated = 0

    for model, public_path, category, dest_name, fields, force_image_only in HERO_ASSETS:
        hero = model.objects.first()
        if not hero:
            continue
        media_path = _copy(public_path, category, dest_name)
        if not media_path:
            stdout.write(style.WARNING(f"  Missing public asset: {public_path}"))
            continue
        for field in fields:
            setattr(hero, field, media_path)
        if force_image_only and hasattr(hero, "show_banner_content"):
            hero.show_banner_content = False
        hero.save()
        updated += 1

    featured = FeaturedEvent.objects.first()
    if featured:
        media_path = _copy(FEATURED_EVENT_ASSET, "event_featured", "slide13_2")
        if media_path:
            featured.image_url = media_path
            featured.save(update_fields=["image_url"])
            updated += 1

    for order, public_path, dest_name in ABOUT_SPLIT_ASSETS:
        split = AboutSplitSection.objects.filter(order=order).first()
        if not split:
            continue
        media_path = _copy(public_path, "about", dest_name)
        if media_path:
            split.image_url = media_path
            split.save(update_fields=["image_url"])
            updated += 1

    for title, public_path in UPCOMING_EVENT_ASSETS:
        event = UpcomingEvent.objects.filter(title=title).first()
        if not event:
            continue
        safe = "".join(c if c.isalnum() else "_" for c in title.lower())[:40]
        media_path = _copy(public_path, "event_upcoming", safe)
        if media_path:
            event.image_url = media_path
            event.save(update_fields=["image_url"])
            updated += 1

    if updated:
        stdout.write(style.SUCCESS(f"  Public assets synced to media ({updated} records)"))
    else:
        stdout.write("  Public assets: nothing to sync (run migrate first)")
