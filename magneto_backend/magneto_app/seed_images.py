"""Assign real Magneto Mall photos to CMS models (client magneto_photos folder)."""
from django.core.management.base import BaseCommand

from magneto_app.mall_photos import (
    ABOUT_GALLERY,
    ATRIUM_MULTI,
    CORRIDOR_CROSSWORD,
    EXPERIENCE_POOL,
    EXTERIOR,
    FOOD_COURT,
    FUN_POOL,
    FUN_TIMEZONE,
    STORES_LIFESTYLE,
    STORES_NYKAA,
    STORES_SUNGLASS,
    STORES_USPOLO,
    STORE_POOL,
    resolve_fun_photo,
)
from magneto_app.models import (
    AboutGalleryImage,
    AboutPillar,
    AboutSplitSection,
    ClubroomFeaturedNight,
    ClubroomHighlight,
    ClubroomVenueItem,
    ExtraordinaryExperience,
    FunGamesFeature,
    IconicBoutiqueBrand,
)
from magneto_app.seed_utils import get_or_create_file


def media(path, cat, name):
    return get_or_create_file(path, cat, name)


class Command(BaseCommand):
    help = "Fixes all CMS image fields to use real Magneto Mall photos"

    def handle(self, *args, **options):
        brand_img_by_name = {
            "Lifestyle": STORES_LIFESTYLE,
            "Nykaa": STORES_NYKAA,
            "Sunglass Hut": STORES_SUNGLASS,
            "US Polo Assn.": STORES_USPOLO,
        }
        for i, brand in enumerate(IconicBoutiqueBrand.objects.order_by("order"), 0):
            img_path = brand_img_by_name.get(brand.name) or STORE_POOL[i % len(STORE_POOL)]
            brand.image_url = media(img_path, "brands", f"iconic_{brand.order}")
            brand.save()
        self.stdout.write(f"  Iconic brands: {IconicBoutiqueBrand.objects.count()}")

        for i, exp in enumerate(ExtraordinaryExperience.objects.order_by("order"), 0):
            exp.image_url = media(EXPERIENCE_POOL[i % len(EXPERIENCE_POOL)], "experiences", f"exp_{i}")
            exp.save()

        for i, split in enumerate(AboutSplitSection.objects.order_by("order"), 0):
            pool = [EXTERIOR, ATRIUM_MULTI, FOOD_COURT, STORES_LIFESTYLE]
            split.image_url = media(pool[i % len(pool)], "about", f"split_{split.order}")
            split.save()
        self.stdout.write(f"  About splits: {AboutSplitSection.objects.count()}")

        for i, pillar in enumerate(AboutPillar.objects.order_by("order"), 0):
            pools = [STORE_POOL, [FOOD_COURT, ATRIUM_MULTI], [EXTERIOR, CORRIDOR_CROSSWORD], [STORES_LIFESTYLE]]
            img = pools[i % len(pools)][i % len(pools[i % len(pools)])]
            pillar.image_url = media(img, "about_pillars", f"pillar_{pillar.order}")
            pillar.save()
        self.stdout.write(f"  About pillars: {AboutPillar.objects.count()}")

        AboutGalleryImage.objects.all().delete()
        for order, (img, alt, tall) in enumerate(ABOUT_GALLERY, 1):
            AboutGalleryImage.objects.create(
                image_url=media(img, "about_gallery", f"gallery_{order}"),
                alt_text=alt,
                is_tall=tall,
                order=order,
            )
        self.stdout.write(f"  About gallery: {len(ABOUT_GALLERY)} photos")

        for i, f in enumerate(FunGamesFeature.objects.order_by("order"), 0):
            matched = resolve_fun_photo(f.title)
            img = matched or FUN_POOL[i % len(FUN_POOL)]
            f.image_url = media(img, "fun_games", f"fun_{f.order}")
            f.save()
        self.stdout.write(f"  Fun & Games features: {FunGamesFeature.objects.count()}")

        official = "/images/official"
        club_pool = [
            f"{official}/guestrooms-gallery-07.jpg",
            f"{official}/guestrooms-gallery-08.jpg",
            f"{official}/guestrooms-gallery-09.jpg",
            f"{official}/guestrooms-gallery-10.jpg",
            f"{official}/clubroom-banner.jpg",
        ]
        for i, night in enumerate(ClubroomFeaturedNight.objects.order_by("order"), 0):
            night.image_url = media(club_pool[i % len(club_pool)], "clubroom", f"night_{night.order}")
            night.save()

        for i, h in enumerate(ClubroomHighlight.objects.order_by("order"), 0):
            h.image_url = media(club_pool[(i + 1) % len(club_pool)], "clubroom_highlights", f"hl_{h.order}")
            h.save()

        from magneto_app.mall_photos import ATRIUM_PVR, FOOD_COURT

        venue_photos = {
            "10 downing street pub": FOOD_COURT,
            "10 downing street": FOOD_COURT,
            "pvr cinemas": ATRIUM_PVR,
            "deluxe room": f"{official}/guestrooms-gallery-08.jpg",
            "executive suite": f"{official}/guestrooms-gallery-09.jpg",
        }
        for item in ClubroomVenueItem.objects.order_by("section__order", "order"):
            key = (item.name or "").strip().lower()
            path = venue_photos.get(key, club_pool[item.order % len(club_pool)])
            item.image_url = media(path, "clubroom_venue", f"venue_{item.order}_{item.section_id}")
            item.save()

        self.stdout.write(
            f"  Clubroom cards: {ClubroomFeaturedNight.objects.count()} featured, "
            f"{ClubroomHighlight.objects.count()} highlights, "
            f"{ClubroomVenueItem.objects.count()} venue items"
        )

        self.stdout.write(self.style.SUCCESS("Real mall photos applied to all sections."))


def run(stdout, style, **options):
    cmd = Command()
    cmd.stdout = stdout
    cmd.style = style
    cmd.handle(**options)
