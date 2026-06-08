from django.core.management.base import BaseCommand
from magneto_app.seed_utils import get_or_create_file
from magneto_app.models import ServiceHero, ServiceItem

def default_hero():
    banner = get_or_create_file("/images/mall/corridor-crossword.jpg", "services", "hero_banner")
    return {
        "tag": "Customer Services",
        "title": "Guest Services <br /> <span>at Magneto</span>",
        "description": (
            "Parking, family care, concierge, and on-call assistance so every visit "
            "to Magneto The Mall, Raipur feels effortless."
        ),
        "banner_image_url": banner,
        "show_banner_content": True,
    }

# Service names + icons aligned with magnetothemall.com; descriptions are our own copy.
DEFAULT_SERVICES = [
    (
        "Vehicle Parking",
        "Multilevel parking bays with clear signage at the main G.E. Road entrance.",
        "/images/services/vehicle-parking.png",
    ),
    (
        "Wheelchair",
        "Complimentary wheelchairs at entry points with staff assistance across all floors.",
        "/images/services/wheelchair.png",
    ),
    (
        "Lost & Found",
        "Report or collect misplaced belongings at the guest services desk.",
        "/images/services/lost-found.png",
    ),
    (
        "News Paper",
        "Daily newspapers available for guests at the information lounge.",
        "/images/services/news-paper.png",
    ),
    (
        "Kids Safety Band",
        "Safety wristbands for children so families can reunite quickly if separated.",
        "/images/services/kids-safety-band.png",
    ),
    (
        "Car Calling",
        "Request your vehicle to the pickup bay without returning to the parking deck.",
        "/images/services/car-calling.png",
    ),
    (
        "ATM",
        "On-site ATMs for quick cash withdrawals while you shop or dine.",
        "/images/services/atm.png",
    ),
    (
        "Baby Stroller",
        "Complimentary strollers on loan from guest services for comfortable family shopping.",
        "/images/services/baby-stroller.png",
    ),
    (
        "Baby Changing",
        "Clean, private baby changing rooms with essentials for parents on the go.",
        "/images/services/baby-changing.png",
    ),
    (
        "Kids Play",
        "Supervised soft-play corners so little ones can take a break between store visits.",
        "/images/services/kids-play.png",
    ),
    (
        "Free Manure",
        "Complimentary plant-care support for guests — ask at the information desk.",
        "/images/services/free-manure.png",
    ),
    (
        "Communication Center",
        "Phone and messaging assistance for guests who need to stay in touch during their visit.",
        "/images/services/communication-center.png",
    ),
    (
        "Information Center",
        "Mall maps, store directories, and friendly guidance at every information desk.",
        "/images/services/information-center.png",
    ),
    (
        "Bag Point",
        "Secure bag drop and parcel holding while you shop hands-free.",
        "/images/services/bag-point.png",
    ),
    (
        "Baby Feeding",
        "Quiet nursing and feeding rooms for mothers and infants.",
        "/images/services/baby-feeding.png",
    ),
    (
        "WiFi",
        "High-speed Wi-Fi across mall common areas — connect and browse freely.",
        "/images/services/wifi.png",
    ),
    (
        "Meditation Room",
        "A calm, quiet space for prayer and reflection away from the mall bustle.",
        "/images/services/meditation-room.png",
    ),
    (
        "Driver Delight",
        "Comfort lounge and facilities for chauffeurs and drivers waiting at the mall.",
        "/images/services/driver-delight.png",
    ),
    (
        "Umbrella Service",
        "Borrow umbrellas during sudden showers — return them before you leave.",
        "/images/services/umbrella-service.png",
    ),
    (
        "First Aid Service",
        "Trained first-aid staff and emergency medical support across the centre.",
        "/images/services/first-aid.png",
    ),
    (
        "Car Wash",
        "On-site car wash and detailing while you shop or dine inside the mall.",
        "/images/services/car-wash.png",
    ),
    (
        "Announcement System",
        "Mall-wide announcements for safety updates, events, and guest information.",
        "/images/services/announcement-system.png",
    ),
    (
        "Mechanic On Call",
        "Basic vehicle assistance and mechanic support available on request.",
        "/images/services/mechanic-on-call.png",
    ),
    (
        "Valet Parking",
        "Professional valet at the main arrival court — drive up and let our team park for you.",
        "/images/services/valet-parking.jpg",
    ),
    (
        "Sanitary Napkins",
        "Complimentary sanitary products available at guest services and select restrooms.",
        "/images/services/sanitary-napkins.jpg",
    ),
    (
        "Tailoring Service",
        "Quick alterations and tailoring partners for urgent clothing fixes.",
        "/images/services/tailoring-service.png",
    ),
    (
        "Drinking Water Facility",
        "Filtered drinking water stations across common areas.",
        "/images/services/drinking-water.png",
    ),
    (
        "Free Air Pump Services",
        "Complimentary tyre air pump for guests in the parking area.",
        "/images/services/air-pump.jpg",
    ),
    (
        "Shoe Shinning Service",
        "Professional shoe shine and quick polish while you continue shopping.",
        "/images/services/shoe-shining.jpg",
    ),
    (
        "Porter service",
        "Porters to help with heavy bags, gifts, and shopping parcels.",
        "/images/services/porter-service.jpg",
    ),
]


def _service_records():
    records = []
    for order, (title, description, icon_path) in enumerate(DEFAULT_SERVICES, 1):
        records.append(
            {
                "title": title,
                "description": description,
                "icon": icon_path,
                "order": order,
            }
        )
    return records


class Command(BaseCommand):
    help = "Seeds initial data for the Magneto Mall Services Page"

    def add_arguments(self, parser):
        parser.add_argument(
            "--restore-defaults",
            action="store_true",
            help="Reset hero and all service items to default demo copy (e.g. after presentation seed)",
        )

    def handle(self, *args, **kwargs):
        self.stdout.write("Seeding Magneto Mall Services Page data...")

        if kwargs.get("restore_defaults"):
            self._restore_defaults()
            return

        hero = ServiceHero.objects.first()
        if hero is None:
            ServiceHero.objects.create(**default_hero())
            self.stdout.write(self.style.SUCCESS("Created ServiceHero"))
        else:
            self.stdout.write("ServiceHero already exists.")

        if not ServiceItem.objects.exists():
            self._create_all_items()
            self.stdout.write(self.style.SUCCESS("Created ServiceItem items"))
        else:
            self.stdout.write("ServiceItem items already exist.")

        self.stdout.write(self.style.SUCCESS("All Services Page initial data seeded successfully!"))

    def _create_all_items(self):
        for s in _service_records():
            data = dict(s)
            slug = "".join(c for c in data["title"].lower() if c.isalnum() or c in ("_", "-"))[:40]
            data["icon"] = get_or_create_file(data["icon"], "services_icons", f"service_{slug}")
            ServiceItem.objects.create(**data)

    def _restore_defaults(self):
        hero = ServiceHero.objects.first()
        if hero:
            for key, value in default_hero().items():
                setattr(hero, key, value)
            hero.save()
            self.stdout.write(self.style.SUCCESS("Restored ServiceHero defaults"))
        else:
            ServiceHero.objects.create(**default_hero())
            self.stdout.write(self.style.SUCCESS("Created ServiceHero"))

        ServiceItem.objects.all().delete()
        self._create_all_items()
        self.stdout.write(self.style.SUCCESS(f"Restored {len(DEFAULT_SERVICES)} ServiceItem entries"))


def run(stdout, style, restore_defaults=False):
    cmd = Command()
    cmd.stdout = stdout
    cmd.style = style
    cmd.handle(restore_defaults=restore_defaults)
