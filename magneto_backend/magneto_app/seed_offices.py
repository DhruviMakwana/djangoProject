"""Seed offices page — Magneto Offizo workspaces (Conclave removed from site)."""
from django.core.management.base import BaseCommand

from magneto_app.cleanup_removed_cms import purge_removed_frontend_sections
from magneto_app.seed_utils import get_or_create_file
from magneto_app.models import (
    OfficesHero,
    OfficesStat,
    OfficesSplitSection,
    OfficesOperationsHeader,
    OfficesService,
    OfficesCta,
)

OFFICIAL = "/images/official"


def media(path, cat, name):
    return get_or_create_file(path, cat, name)


class Command(BaseCommand):
    help = "Seeds Magneto Offices (Offizo) from official site content"

    def handle(self, *args, **options):
        purge_removed_frontend_sections(self.stdout, self.style)

        # 08 = Offizo conference space (07 was Conclave reception — removed from site)
        hero_img = media(f"{OFFICIAL}/offices-gallery-08.jpg", "offices", "hero_bg")

        hero, _ = OfficesHero.objects.update_or_create(
            id=1,
            defaults={
                "kicker": "Magneto Offizo",
                "title": "Premium workspaces on G.E. Road",
                "lead": (
                    "Magneto Offizo brings grade-A commercial spaces with unmatched mall footfall, "
                    "24/7 security, and Avinash Group infrastructure on Raipur's most coveted retail corridor."
                ),
                "btn1_text": "Schedule a tour",
                "btn1_link": "/contact",
                "btn2_text": "View specifications",
                "btn2_link": "#offices-spec",
                "banner_image_url": hero_img,
                "show_banner_content": False,
            },
        )
        hero.banner_image_url = hero_img
        hero.show_banner_content = False
        hero.kicker = "Magneto Offizo"
        hero.title = "Premium workspaces on G.E. Road"
        hero.lead = (
            "Scale your brand at Magneto Offizo — built-in audience of millions of mall visitors, "
            "full marketing support, and Central India's landmark address."
        )
        hero.save()

        OfficesStat.objects.all().delete()
        for val, label, order in [
            ("Offizo", "Coworking & offices", 1),
            ("3rd Floor", "Magneto The Mall", 2),
            ("G.E. Road", "Prime Raipur address", 3),
        ]:
            OfficesStat.objects.create(value=val, label=label, order=order)

        OfficesSplitSection.objects.all().delete()
        splits = [
            {
                "kicker": "Magneto Offizo",
                "title": "Work where Raipur shops and dines",
                "para1": (
                    "Magneto Offizo offers flexible office plates with premium arrival experience, "
                    "badge-integrated access, and direct connectivity to the mall's retail and food court."
                ),
                "para2": "Ideal for growing teams that want visibility on G.E. Road without leaving the Magneto ecosystem.",
                "image_url": media(f"{OFFICIAL}/offices-gallery-08.jpg", "offices", "split_offizo"),
                "is_reverse": False,
                "order": 1,
            },
            {
                "kicker": "Built-in audience",
                "title": "Millions of visitors at your doorstep",
                "para1": (
                    "Access a captive shopper base already visiting Magneto The Mall for brands, "
                    "dining, movies, and events — accelerate growth with mall-led marketing."
                ),
                "para2": "Full brand support through Avinash Group events, influencer networks, and mall activations.",
                "image_url": media(f"{OFFICIAL}/offices-gallery-10.jpg", "offices", "split_audience"),
                "is_reverse": True,
                "order": 2,
            },
        ]
        for sp in splits:
            OfficesSplitSection.objects.create(**sp)

        hdr, _ = OfficesOperationsHeader.objects.get_or_create(pk=1)
        hdr.kicker = "Operations"
        hdr.title = "One command layer for Magneto offices"
        hdr.lead = "Facilities, security, and tenant services aligned with the wider Magneto operations team."
        hdr.save()

        OfficesService.objects.all().delete()
        for title, text, order in [
            ("24/7 security", "Controlled access, visitor pre-registration, and monitored routes for mixed-use operations.", 1),
            ("Mall connectivity", "Direct access to retail, dining, PVR, and guest services for your teams and clients.", 2),
            ("Marketing support", "Events, influencer tie-ups, and mall activations to amplify your brand presence.", 3),
            ("Avinash infrastructure", "Power backup, housekeeping, and engineering desk shared with the Magneto precinct.", 4),
        ]:
            OfficesService.objects.create(title=title, text=text, order=order)

        cta, _ = OfficesCta.objects.get_or_create(pk=1)
        cta.title = "Talk to Magneto leasing"
        cta.text = "Brokers and occupiers can request floor plans, test fits, and a walkthrough of Magneto Offizo."
        cta.btn_text = "Office enquiry"
        cta.btn_link = "/clubroom/offices/enquire"
        cta.save()

        self.stdout.write(self.style.SUCCESS("Official offices seed complete (Offizo only)."))


def run(stdout, style, **options):
    cmd = Command()
    cmd.stdout = stdout
    cmd.style = style
    cmd.handle(**options)
