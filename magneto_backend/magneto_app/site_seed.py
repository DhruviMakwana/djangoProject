"""
Magneto Mall — full site seed (all pages, one place).

Run from magneto_backend/ (after migrate on live server):
    python manage.py migrate
    python manage.py seed_site

Images ship in Frontend/public/ — seed_site copies them into media/uploads/
(no local PPT file required for other developers or the server).

Steps:
  1. Presentation copy (home, about metrics/pillars, events, contact)
  2. Official CMS (home hero, store, food, movies, map)
  3. Scraped tenants (stores, food, fun & games, clubroom + venue sections, map pins)
  4. Offices page
  5. Gallery images across sections (about pillars, clubroom venue photos)
  6. Contact page
  7. Guest services
  8. Privacy policy
"""
from magneto_app.seed_contact import run as seed_contact
from magneto_app.seed_hero_banners import (
    backfill_hero_banners,
    ensure_demo_page_banners,
    ensure_page_banner_slides,
    ensure_movie_hero_fields,
)
from magneto_app.seed_public_assets import sync_public_assets
from magneto_app.seed_images import run as seed_images
from magneto_app.seed_offices import run as seed_offices
from magneto_app.seed_official_cms import apply_official_cms
from magneto_app.seed_presentation import run as seed_presentation
from magneto_app.seed_privacy import run as seed_privacy
from magneto_app.seed_scraped import run as seed_scraped
from magneto_app.seed_services import run as seed_services
from magneto_app.seed_pr_media import run as seed_pr_media
from magneto_app.seed_offers import run as seed_offers


def run_full_seed(stdout, style, skip_presentation=False, skip_scraped=False):
    stdout.write(style.MIGRATE_HEADING("Magneto Mall — full site seed"))
    stdout.write("Populates every page with official Magneto content.\n")

    steps = []
    if not skip_presentation:
        steps.append((1, "Presentation copy (PPT)", lambda: seed_presentation(stdout, style)))
    else:
        stdout.write(style.WARNING("Skipped step 1 — presentation copy"))

    steps.append((2, "Official CMS content", lambda: apply_official_cms(stdout, style)))

    if not skip_scraped:
        steps.append((3, "Scraped tenants", lambda: seed_scraped(stdout, style)))
    else:
        stdout.write(style.WARNING("Skipped step 3 — scraped tenants"))

    steps.extend([
        (4, "Offices page", lambda: seed_offices(stdout, style)),
        (5, "Official gallery images", lambda: seed_images(stdout, style)),
        (6, "Contact page", lambda: seed_contact(stdout, style)),
        (7, "Guest services", lambda: seed_services(stdout, style, restore_defaults=True)),
        (8, "Privacy policy", lambda: seed_privacy(stdout, style)),
        (9, "PR & Media page", lambda: seed_pr_media(stdout, style, refresh=False)),
        (10, "Offers page", lambda: seed_offers(stdout, style)),
    ])

    for number, label, fn in steps:
        stdout.write(style.MIGRATE_LABEL(f"Step {number}: {label}"))
        try:
            fn()
        except Exception as exc:
            stdout.write(style.WARNING(f"  Warning — {exc}"))
        else:
            stdout.write(style.SUCCESS(f"  Step {number} complete"))

    stdout.write(style.MIGRATE_LABEL("Final: sync images from Frontend/public"))
    ensure_movie_hero_fields(stdout, style)
    backfill_hero_banners(stdout, style)
    ensure_demo_page_banners(stdout, style)
    ensure_page_banner_slides(stdout, style)
    sync_public_assets(stdout, style)

    stdout.write("")
    stdout.write(style.SUCCESS("Done — all site pages are populated."))
