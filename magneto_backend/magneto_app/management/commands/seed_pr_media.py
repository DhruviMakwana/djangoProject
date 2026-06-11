from django.core.management.base import BaseCommand

from magneto_app.seed_pr_media import run as seed_pr_media


class Command(BaseCommand):
    help = "Load demo PR & Media gallery (sample images + links for design preview)"

    def add_arguments(self, parser):
        parser.add_argument(
            "--refresh",
            action="store_true",
            help="Delete existing media items and reload demo gallery",
        )

    def handle(self, *args, **options):
        seed_pr_media(self.stdout, self.style, refresh=options["refresh"])
