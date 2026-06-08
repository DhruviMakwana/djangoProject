"""
Fill the entire Magneto Mall website — one command.

Usage (from magneto_backend/):
    python manage.py seed_site

All seed data and logic lives in magneto_app/site_seed.py and magneto_app/seed_*.py.
"""
from django.core.management.base import BaseCommand

from magneto_app.site_seed import run_full_seed


class Command(BaseCommand):
    help = "Populate the full Magneto Mall website (single command)"

    def add_arguments(self, parser):
        parser.add_argument(
            "--skip-presentation",
            action="store_true",
            help="Skip PPT presentation copy (step 1)",
        )
        parser.add_argument(
            "--skip-scraped",
            action="store_true",
            help="Skip scraped tenant import (step 3)",
        )

    def handle(self, *args, **options):
        run_full_seed(
            self.stdout,
            self.style,
            skip_presentation=options["skip_presentation"],
            skip_scraped=options["skip_scraped"],
        )
