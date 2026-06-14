from django.core.management.base import BaseCommand

from magneto_app.seed_offers import run as seed_offers


class Command(BaseCommand):
    help = "Seed Offers page hero (optional cards via admin)"

    def add_arguments(self, parser):
        parser.add_argument("--refresh", action="store_true", help="Clear offer cards before seeding")

    def handle(self, *args, **options):
        seed_offers(self.stdout, self.style, refresh=options["refresh"])
