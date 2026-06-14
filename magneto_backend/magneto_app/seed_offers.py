"""Offers page — banner + optional offer cards (all fields optional in admin)."""

from magneto_app.models import OffersHero, OfferCard
from magneto_app.seed_utils import get_or_create_file

HERO_IMAGE = "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=85"

SAMPLE_OFFERS = [
    (
        "Weekend Shopping Fest",
        "Flat deals and brand surprises across fashion, lifestyle, and dining every Saturday & Sunday.",
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=85",
    ),
    (
        "Dining Delights",
        "Special combos and festive menus at food court favourites — perfect for family outings.",
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900&q=85",
    ),
    (
        "PVR Movie Nights",
        "Blockbuster screenings with snack bundles — check the concierge desk for this week's picks.",
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900&q=85",
    ),
    (
        "Festive Atrium Décor",
        "Seasonal celebrations, live music, and themed weekends in the Magneto atrium.",
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&q=85",
    ),
]


def run(stdout, style, refresh=False):
    stdout.write("Seeding Offers page...")

    hero_banner = get_or_create_file(HERO_IMAGE, "offers", "hero_banner")
    hero = OffersHero.objects.first()
    if not hero:
        OffersHero.objects.create(
            eyebrow="",
            title="",
            lead="",
            banner_image_url=hero_banner,
            show_banner_content=False,
        )
        stdout.write(style.SUCCESS("  Created Offers banner (image-only)"))
    elif hero_banner and not hero.banner_image_url:
        hero.banner_image_url = hero_banner
        hero.save(update_fields=["banner_image_url"])

    if refresh:
        OfferCard.objects.all().delete()

    if not OfferCard.objects.exists():
        for order, (title, description, image) in enumerate(SAMPLE_OFFERS, 1):
            OfferCard.objects.create(
                title=title,
                description=description,
                image_url=get_or_create_file(image, "offers", f"card_{order}"),
                order=order,
            )
        stdout.write(style.SUCCESS(f"  Created {len(SAMPLE_OFFERS)} offer cards"))
    else:
        stdout.write(f"  {OfferCard.objects.count()} offer card(s) already present.")

    stdout.write(style.SUCCESS("Offers seed complete."))
