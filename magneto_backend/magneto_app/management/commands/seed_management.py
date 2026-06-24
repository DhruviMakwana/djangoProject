"""
Single seed command for Avinash Magneto Mall CMS.

Imports live site content from production public APIs by default.
About, PR & Media, and Offers use local PPT presentation content + images.

Usage (from magneto_backend/):
    python scripts/extract_ppt_assets.py   # once, if /images/ppt/ is empty
    python manage.py migrate
    python manage.py seed_management

    python manage.py seed_management --origin https://mall.adyantsofttech.com
"""
from django.core.management.base import BaseCommand

from magneto_app.seed_production import DEFAULT_ORIGIN, run_production_seed


class Command(BaseCommand):
    help = "Populate Avinash Magneto Mall CMS from the live site (single seed command)"

    def add_arguments(self, parser):
        parser.add_argument(
            "--origin",
            default=DEFAULT_ORIGIN,
            help=f"Site origin to import from (default: {DEFAULT_ORIGIN})",
        )

    def handle(self, *args, **options):
        run_production_seed(
            self.stdout,
            self.style,
            origin=options["origin"],
        )
