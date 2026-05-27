from django.core.management.base import BaseCommand
from magneto_app.seed_utils import get_or_create_file
from magneto_app.models import (
    OfficesHero,
    OfficesStat,
    OfficesSplitSection,
    OfficesOperationsHeader,
    OfficesService,
    OfficesInventoryHeader,
    OfficesSuite,
    OfficesCta
)

class Command(BaseCommand):
    help = "Seeds initial data for the Magneto Mall Offices Page"

    def handle(self, *args, **kwargs):
        self.stdout.write("Seeding Magneto Mall Offices Page data...")

        # 1. Hero
        if not OfficesHero.objects.exists():
            OfficesHero.objects.create(
                kicker="Work above the plaza",
                title="Offices at Magneto",
                lead="Grade-A workspace with strong infrastructure, 24/7 security, and a professional arrival experience designed for modern businesses.",
                btn1_text="Schedule a tour",
                btn1_link="/contact",
                btn2_text="View specifications",
                btn2_link="#offices-spec"
            )
            self.stdout.write(self.style.SUCCESS("Created OfficesHero"))
        else:
            self.stdout.write("OfficesHero already exists.")

        # 2. Stats
        if not OfficesStat.objects.exists():
            stats = [
                {"value": "32", "label": "Storeys of workspace", "order": 1},
                {"value": "LEED", "label": "Gold-target core and shell", "order": 2},
                {"value": "1:8k", "label": "Raised floor loading", "order": 3}
            ]
            for s in stats:
                OfficesStat.objects.create(**s)
            self.stdout.write(self.style.SUCCESS("Created OfficesStat items"))
        else:
            self.stdout.write("OfficesStat items already exist.")

        # 3. Split Sections
        if not OfficesSplitSection.objects.exists():
            splits = [
                {
                    "kicker": "Specification",
                    "title": "Infrastructure without theatre",
                    "para1": "Dual telecom meet-me rooms, N+1 chillers, and floor-by-floor air quality dashboards are monitored from a single Magneto engineering desk, so issues are resolved quickly and consistently.",
                    "para2": "Typical plates range from 12,000 to 28,000 sq ft clear span with 3.1 m finished ceilings, low-VOC finishes, and shading tuned for afternoon glare on south-west faces.",
                    "image_url": "https://images.pexels.com/photos/35203647/pexels-photo-35203647.jpeg",
                    "is_reverse": False,
                    "order": 1
                },
                {
                    "kicker": "Amenities",
                    "title": "Tenant life on the podium",
                    "para1": "Members' salon, parent rooms, podcast suites, and a rooftop track, all badge-integrated with the retail loyalty programme for cross-use perks and guest parking validation.",
                    "para2": "Dedicated shuttles sync with cinema and Club Room peaks so teams can entertain clients without leaving the district; private dining is handled through Magneto concierge.",
                    "image_url": "https://images.unsplash.com/photo-1748050869060-c8d7a93bff71?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
                    "is_reverse": True,
                    "order": 2
                }
            ]
            for sp in splits:
                sp["image_url"] = get_or_create_file(sp["image_url"], "offices", f"split_{sp['order']}")
                OfficesSplitSection.objects.create(**sp)
            self.stdout.write(self.style.SUCCESS("Created OfficesSplitSection items"))
        else:
            self.stdout.write("OfficesSplitSection items already exist.")

        # 4. Operations Header
        if not OfficesOperationsHeader.objects.exists():
            OfficesOperationsHeader.objects.create(
                kicker="Operations",
                title="One command layer for the tower",
                lead="Facilities, IT handoffs, and crisis playbooks are written for a mixed-use asset, so your workplace team inherits clarity on day one."
            )
            self.stdout.write(self.style.SUCCESS("Created OfficesOperationsHeader"))
        else:
            self.stdout.write("OfficesOperationsHeader already exists.")

        # 5. Services
        if not OfficesService.objects.exists():
            services = [
                {
                    "title": "Engineering desk",
                    "text": "24/7 BMS support, fault ticketing, and preventative maintenance aligned with the wider Magneto operations team.",
                    "order": 1
                },
                {
                    "title": "Connectivity",
                    "text": "Diverse fibre paths, meet-me rooms, and pre-cabled risers ready for fast handover to tenant IT teams.",
                    "order": 2
                },
                {
                    "title": "Security & access",
                    "text": "Turnstile analytics, visitor pre-registration, and controlled access routes designed for mixed-use operations.",
                    "order": 3
                },
                {
                    "title": "Sustainability",
                    "text": "Energy dashboards, EV charging, and waste partnerships shared with the rest of the Magneto precinct.",
                    "order": 4
                }
            ]
            for sv in services:
                OfficesService.objects.create(**sv)
            self.stdout.write(self.style.SUCCESS("Created OfficesService items"))
        else:
            self.stdout.write("OfficesService items already exist.")

        # 6. Inventory Header
        if not OfficesInventoryHeader.objects.exists():
            OfficesInventoryHeader.objects.create(
                kicker="Inventory",
                title="Staged suites & floor plates",
                lead="Six reference configurations for tours, each with a distinct visual story, furniture palette, and load charts ready for your fit-out architect."
            )
            self.stdout.write(self.style.SUCCESS("Created OfficesInventoryHeader"))
        else:
            self.stdout.write("OfficesInventoryHeader already exists.")

        # 7. Suites
        if not OfficesSuite.objects.exists():
            suites = [
                {
                    "title": "Headquarters suites",
                    "text": "Corner glass, acoustic ceilings, and furnished pantries for teams that want a polished corporate address.",
                    "image_url": "https://images.pexels.com/photos/5444194/pexels-photo-5444194.jpeg",
                    "order": 1
                },
                {
                    "title": "Project studios",
                    "text": "Single-floor work plates with direct lift access, flexible layouts, and room for design, tech, or content teams.",
                    "image_url": "https://images.unsplash.com/photo-1759301495186-d3787210df5b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
                    "order": 2
                },
                {
                    "title": "Client arrival lobby",
                    "text": "Double-height reception, refined finishes, and visitor routing that keeps office arrivals separate from retail traffic.",
                    "image_url": "https://images.unsplash.com/photo-1767331290386-de84a43d7c49?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
                    "order": 3
                },
                {
                    "title": "Hybrid collaboration wing",
                    "text": "Acoustic pods, writable walls, and bookable focus rooms for hybrid teams that need flexibility on busy days.",
                    "image_url": "https://images.unsplash.com/photo-1768270181430-3e3672a32283?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
                    "order": 4
                },
                {
                    "title": "Board & signing suite",
                    "text": "Private lift access, a formal board table, and presentation-ready connectivity for investor and signing meetings.",
                    "image_url": "https://images.unsplash.com/photo-1770992176317-382f51aff35d?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
                    "order": 5
                },
                {
                    "title": "Wellness floor",
                    "text": "Daylight fitness, mothers' suites, recovery rooms, and calm breakout spaces for a healthier workday.",
                    "image_url": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1600&q=70",
                    "order": 6
                }
            ]
            for st in suites:
                st["image_url"] = get_or_create_file(st["image_url"], "offices_suites", f"suite_{st['order']}")
                OfficesSuite.objects.create(**st)
            self.stdout.write(self.style.SUCCESS("Created OfficesSuite items"))
        else:
            self.stdout.write("OfficesSuite items already exist.")

        # 8. CTA
        if not OfficesCta.objects.exists():
            OfficesCta.objects.create(
                title="Talk to the Magneto workplace studio",
                text="Brokers, occupiers, and architect teams can request stacking plans, load charts, test-fit overlays, and a same-week walkthrough with engineering on the line.",
                btn_text="Email leasing",
                btn_link="/contact"
            )
            self.stdout.write(self.style.SUCCESS("Created OfficesCta"))
        else:
            self.stdout.write("OfficesCta already exists.")

        self.stdout.write(self.style.SUCCESS("All Offices Page initial data seeded successfully!"))
