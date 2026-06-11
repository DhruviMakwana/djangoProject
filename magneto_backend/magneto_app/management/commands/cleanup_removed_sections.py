from django.core.management.base import BaseCommand

from magneto_app.cleanup_removed_cms import purge_removed_frontend_sections


class Command(BaseCommand):
    help = "Remove clubroom venue grids, office suite cards, and Conclave office rows from the database"

    def handle(self, *args, **options):
        purge_removed_frontend_sections(self.stdout, self.style)
        self.stdout.write(self.style.SUCCESS("Cleanup complete. Run seed_offices to refresh Offizo copy."))
