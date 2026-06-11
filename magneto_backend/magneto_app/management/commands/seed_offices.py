from django.core.management.base import BaseCommand

from magneto_app.seed_offices import run as seed_offices


class Command(BaseCommand):
    help = "Seed / refresh Magneto Offizo office content (no Conclave, no suite cards)"

    def handle(self, *args, **options):
        seed_offices(self.stdout, self.style, **options)
