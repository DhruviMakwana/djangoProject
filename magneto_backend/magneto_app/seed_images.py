"""Assign real Magneto Mall photos to CMS models (client magneto_photos folder)."""
from django.core.management.base import BaseCommand

from magneto_app.mall_photos import (
    ATRIUM_MULTI,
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
    AboutSplitSection,
    AboutHighlightSection,
    ClubroomFeaturedNight,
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

        landmark = AboutHighlightSection.objects.filter(
            key=AboutHighlightSection.SECTION_LANDMARK
        ).first()
        if landmark and not landmark.image_url:
            landmark.image_url = media(STORES_LIFESTYLE, "about_highlights", "landmark_section_image")
            landmark.save()
        self.stdout.write("  About highlight sections updated")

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

        self.stdout.write(
            f"  Office & Space featured cards: {ClubroomFeaturedNight.objects.count()}"
        )

        self.stdout.write(self.style.SUCCESS("Real mall photos applied to all sections."))


def run(stdout, style, **options):
    cmd = Command()
    cmd.stdout = stdout
    cmd.style = style
    cmd.handle(**options)
