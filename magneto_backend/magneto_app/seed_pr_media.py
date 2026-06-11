"""Demo PR & Media content — images + external links so editors can preview the page layout."""

from magneto_app.models import PrMediaHero, PrMediaItem
from magneto_app.seed_utils import get_or_create_file
from magneto_app.site_defaults import OFFICIAL_SITE_SETTINGS

# Unsplash + mall-themed URLs (downloaded into media/uploads/pr_media/)
DEMO_ITEMS = [
    {
        "title": "Grand opening — G.E. Road",
        "caption": (
            "Press coverage of Magneto The Mall launch. "
            "Use category Press + Featured for hero spotlight cards."
        ),
        "category": "press",
        "published_label": "Launch · 2024",
        "order": 1,
        "is_featured": True,
        "image_src": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=85",
        "external_link": OFFICIAL_SITE_SETTINGS["google_maps_url"],
    },
    {
        "title": "Festive atrium décor",
        "caption": (
            "Seasonal atrium transformation — upload a wide mall photo "
            "and set category to Campaign."
        ),
        "category": "campaign",
        "published_label": "Diwali 2025",
        "order": 2,
        "is_featured": True,
        "image_src": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=85",
        "external_link": "",
    },
    {
        "title": "Instagram — mall vibes reel",
        "caption": (
            "Social post screenshot or campaign still. "
            "Add External link to the Instagram/Facebook post URL."
        ),
        "category": "social",
        "published_label": "Instagram",
        "order": 3,
        "is_featured": False,
        "image_src": "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1200&q=85",
        "external_link": OFFICIAL_SITE_SETTINGS["social"]["instagram"],
    },
    {
        "title": "Brand activation — plaza",
        "caption": "Pop-up or partner activation on the forecourt. Category: Screenshot / visual.",
        "category": "screenshot",
        "published_label": "Brand partner",
        "order": 4,
        "is_featured": False,
        "image_src": "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=85",
        "external_link": "",
    },
    {
        "title": "Food court feature",
        "caption": "Dining zone highlight for PR kits or social grids.",
        "category": "campaign",
        "published_label": "Food zone",
        "order": 5,
        "is_featured": False,
        "image_src": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=85",
        "external_link": "",
    },
    {
        "title": "PVR premiere night",
        "caption": "Cinema hospitality still — category Video still works for poster frames.",
        "category": "video",
        "published_label": "PVR Magneto",
        "order": 6,
        "is_featured": False,
        "image_src": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=85",
        "external_link": "https://www.youtube.com/@MagnetoMall",
    },
    {
        "title": "Facebook — weekend footfall",
        "caption": "Link out to the live Facebook post when you add real assets.",
        "category": "social",
        "published_label": "Facebook",
        "order": 7,
        "is_featured": False,
        "image_src": "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=85",
        "external_link": OFFICIAL_SITE_SETTINGS["social"]["facebook"],
    },
    {
        "title": "Regional press clipping",
        "caption": "Scan or export of newspaper/digital article — use Press category.",
        "category": "press",
        "published_label": "Press · Raipur",
        "order": 8,
        "is_featured": False,
        "image_src": "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=85",
        "external_link": "",
    },
]

HERO_IMAGE = "https://images.unsplash.com/photo-1555529669-2269763671c0?w=1600&q=85"


def _seed_items(stdout, style):
    for row in DEMO_ITEMS:
        data = dict(row)
        image_src = data.pop("image_src")
        image_path = get_or_create_file(image_src, "pr_media", f"demo_{data['order']}")
        PrMediaItem.objects.create(image_url=image_path, **data)
    stdout.write(style.SUCCESS(f"  Created {len(DEMO_ITEMS)} demo PrMediaItem rows with images"))


def run(stdout, style, refresh=False):
    stdout.write("Seeding PR & Media page (demo images + links)...")

    hero_banner = get_or_create_file(HERO_IMAGE, "pr_media", "hero_banner")

    if refresh:
        PrMediaItem.objects.all().delete()
        stdout.write("  Cleared existing PrMediaItem rows.")

    hero = PrMediaHero.objects.first()
    if not hero:
        PrMediaHero.objects.create(
            eyebrow="Press & media",
            title='Magneto in the <em class="pr-media-hero-accent">spotlight</em>',
            lead=(
                "Campaigns, press coverage, social highlights, and mall moments "
                "captured for partners and visitors. "
                "Edit this hero and gallery items in Django Admin → 14. PR & Media Module."
            ),
            banner_image_url=hero_banner,
            show_banner_content=True,
            spotlight_kicker="Highlights",
            spotlight_title="Featured coverage",
            gallery_kicker="Gallery",
            gallery_title="Press, campaigns & social",
            gallery_lead=(
                "Upload images in Admin, pick a category, and optionally add an "
                "external link (Instagram post, article URL, etc.)."
            ),
        )
        stdout.write(style.SUCCESS("  Created PrMediaHero with banner"))
    else:
        if hero_banner and not hero.banner_image_url:
            hero.banner_image_url = hero_banner
            hero.save(update_fields=["banner_image_url"])
        stdout.write("  PrMediaHero already exists (updated banner if missing).")

    if not PrMediaItem.objects.exists() or refresh:
        _seed_items(stdout, style)
    else:
        stdout.write(
            "  PrMediaItem rows already exist — run "
            "`python manage.py seed_pr_media --refresh` to reload demo gallery."
        )

    stdout.write(style.SUCCESS("PR & Media seed complete."))
