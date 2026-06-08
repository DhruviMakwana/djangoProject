from django.core.management.base import BaseCommand
from magneto_app.seed_utils import get_or_create_file
from magneto_app.models import (
    ContactHero,
    ContactMarqueeItem,
    ContactStat,
    ContactReachInfo,
    ContactDepartment,
    ContactBottomCta,
)

DEPT_IMAGE_URLS = {
    "Guest services & concierge": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=960&q=80",
    "Leasing & retail partnerships": "https://images.unsplash.com/photo-1497366216548-37526070297c?w=960&q=80",
    "Events & brand activations": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=960&q=80",
    "Cinema & private screenings": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=960&q=80",
}


class Command(BaseCommand):
    help = "Seeds initial data for the Magneto Mall Contact page"

    def add_arguments(self, parser):
        parser.add_argument(
            "--refresh-departments",
            action="store_true",
            help="Re-download department card images and update copy",
        )

    def handle(self, *args, **options):
        self.stdout.write("Seeding Magneto Mall Contact Page data...")

        if not ContactHero.objects.exists():
            contact_banner = get_or_create_file("/images/mall/exterior-dusk-hero.jpg", "contact", "exterior_dusk_hero")
            ContactHero.objects.create(
                season_text="Guest relations",
                languages_text="IST · English · हिन्दी",
                eyebrow="Contact Magneto Mall",
                title='Arrive with clarity, <em class="contact-hero-accent">leave with ease</em>',
                lead="One desk for concierge, leasing, activations, and cinema hospitality. We route every note to the right team—typically within one business day.",
                btn1_text="Send a message",
                btn1_link="#contact-form",
                btn2_text="Reach us",
                btn2_link="#contact-reach",
                banner_image_url=contact_banner,
                show_banner_content=True,
            )
            self.stdout.write(self.style.SUCCESS("Created ContactHero"))
        else:
            self.stdout.write("ContactHero already exists.")

        if not ContactMarqueeItem.objects.exists():
            items = [
                "Concierge · 10am–10pm",
                "Leasing walkthroughs by appointment",
                "Events & activations desk",
                "Cinema hospitality",
                "Club Room reservations",
                "Mall map & wayfinding",
            ]
            for order, text in enumerate(items, start=1):
                ContactMarqueeItem.objects.create(text=text, order=order)
            self.stdout.write(self.style.SUCCESS("Created ContactMarqueeItem rows"))
        else:
            self.stdout.write("ContactMarqueeItem rows already exist.")

        if not ContactStat.objects.exists():
            stats = [
                {
                    "value": "< 24h",
                    "label": "Typical reply time",
                    "icon_svg": '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />',
                    "order": 1,
                },
                {
                    "value": "7",
                    "label": "Specialist studios",
                    "icon_svg": '<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-4.5-3v-3a3 3 0 00-3-3h-4.5a3 3 0 00-3 3v3m4.5-6.75h.008v.008H12v-.008zM12 3v1.5m0 0V6m0-2.25h.008v.008H12V3.75z" />',
                    "order": 2,
                },
                {
                    "value": "3",
                    "label": "Guest service desks",
                    "icon_svg": '<path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />',
                    "order": 3,
                },
            ]
            for s in stats:
                ContactStat.objects.create(**s)
            self.stdout.write(self.style.SUCCESS("Created ContactStat rows"))
        else:
            self.stdout.write("ContactStat rows already exist.")

        if not ContactReachInfo.objects.exists():
            ContactReachInfo.objects.create(
                connect_kicker="Connect",
                connect_title="Message, details, and directions—in one view",
                connect_lead="Share your request on the left; keep address, phone, and map context alongside for a seamless handoff to our guest teams.",
                form_kicker="Private note",
                form_title="Send a message",
                form_subtitle="Tell us how we should reach you and which studio should own the reply.",
                reach_kicker="Visit",
                reach_title="Reach us",
                address=(
                    "NH 53, Great Eastern Rd, beside Signature Homes 2, Jivan Vihar, "
                    "Labhandih, Raipur, Chhattisgarh 492001"
                ),
                phone="07712259301",
                email="info@magnetothemall.com",
                map_kicker="Arrival",
                map_title="Getting here",
                map_lead="Open in Google Maps for turn-by-turn directions to Magneto The Mall on G.E. Road.",
                map_iframe_src="https://maps.google.com/maps?q=21.2408168,81.6842606&hl=en&z=17&output=embed",
            )
            self.stdout.write(self.style.SUCCESS("Created ContactReachInfo"))
        else:
            reach = ContactReachInfo.objects.first()
            reach.address = (
                "NH 53, Great Eastern Rd, beside Signature Homes 2, Jivan Vihar, "
                "Labhandih, Raipur, Chhattisgarh 492001"
            )
            reach.phone = "07712259301"
            reach.email = "info@magnetothemall.com"
            reach.map_iframe_src = (
                "https://maps.google.com/maps?q=21.2408168,81.6842606&hl=en&z=17&output=embed"
            )
            reach.map_lead = "Open in Google Maps for turn-by-turn directions to Magneto The Mall on G.E. Road."
            reach.save()
            self.stdout.write("Updated ContactReachInfo with official address and phone.")

        departments = [
            {
                "kicker": "Concierge",
                "title": "Guest services & concierge",
                "description": "Parking, wayfinding, gift services, and day-of visit support—our ambassadors keep your trip effortless.",
                "alt_text": "Bright mall atrium with shoppers",
                "cta_text": "Email guest services",
                "cta_link": "mailto:concierge@magnetomall.in",
                "order": 1,
            },
            {
                "kicker": "Leasing",
                "title": "Leasing & retail partnerships",
                "description": "Boutique, anchor, and F&B opportunities with floor plans, footfall data, and co-marketing support.",
                "alt_text": "Modern office meeting space",
                "cta_text": "Discuss a space",
                "cta_link": "mailto:leasing@magnetomall.in",
                "order": 2,
            },
            {
                "kicker": "Activations",
                "title": "Events & brand activations",
                "description": "Pop-ups, launches, and seasonal programming across the plaza, food zone, and cinema forecourt.",
                "alt_text": "Event hall with stage lighting",
                "cta_text": "Plan an activation",
                "cta_link": "mailto:events@magnetomall.in",
                "order": 3,
            },
            {
                "kicker": "Cinema",
                "title": "Cinema & private screenings",
                "description": "Block bookings, premieres, and hospitality for Magneto’s premium screens and private suites.",
                "alt_text": "Cinema auditorium seating",
                "cta_text": "Book a screening",
                "cta_link": "mailto:cinema@magnetomall.in",
                "order": 4,
            },
        ]

        refresh = options["refresh_departments"]
        if not ContactDepartment.objects.exists() or refresh:
            if refresh and ContactDepartment.objects.exists():
                ContactDepartment.objects.all().delete()
                self.stdout.write("Cleared existing ContactDepartment rows for refresh.")

            for d in departments:
                image_path = get_or_create_file(
                    DEPT_IMAGE_URLS[d["title"]],
                    "contact_departments",
                    f"dept_{d['order']}",
                )
                ContactDepartment.objects.create(image_url=image_path, **d)
            self.stdout.write(self.style.SUCCESS("Created ContactDepartment cards"))
        else:
            self.stdout.write("ContactDepartment cards already exist (use --refresh-departments to replace images).")

        if not ContactBottomCta.objects.exists():
            ContactBottomCta.objects.create(
                kicker="By appointment",
                title="Tour Magneto with a host",
                text="Leasing walks, press previews, and VIP cinema experiences are scheduled in 45-minute windows—tell us your arrival corridor and we will stage the route.",
                btn_text="Request a walkthrough",
                btn_link="mailto:visits@magnetomall.in",
            )
            self.stdout.write(self.style.SUCCESS("Created ContactBottomCta"))
        else:
            self.stdout.write("ContactBottomCta already exists.")

        self.stdout.write(self.style.SUCCESS("Contact page seed complete."))


def run(stdout, style, refresh_departments=False):
    cmd = Command()
    cmd.stdout = stdout
    cmd.style = style
    cmd.handle(refresh_departments=refresh_departments)
