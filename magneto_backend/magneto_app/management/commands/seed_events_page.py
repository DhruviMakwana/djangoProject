from django.core.management.base import BaseCommand
from magneto_app.models import (
    EventHero,
    EventHighlight,
    FeaturedEvent,
    UpcomingEvent
)

class Command(BaseCommand):
    help = "Seeds initial data for the Magneto Mall Events Page"

    def handle(self, *args, **kwargs):
        self.stdout.write("Seeding Magneto Mall Events Page data...")

        # 1. Event Hero
        if not EventHero.objects.exists():
            EventHero.objects.create(
                season="Spring season 2026",
                live_text="Live · Limited seats",
                eyebrow="Festivals & experiences",
                title="The city's stage, under our dome",
                lead="International-calibre productions, brand-first activations, and family weekends—curated so every visit feels like opening night."
            )
            self.stdout.write(self.style.SUCCESS("Created EventHero"))

        # 2. Event Highlights
        if not EventHighlight.objects.exists():
            highlights = [
                {
                    "eyebrow": "Limited offer",
                    "title": "Weekend valet & lounge access",
                    "subtitle": "Complimentary priority parking when you RSVP to any April headline event.",
                    "cta": "Claim offer",
                    "href": "/contact",
                    "image_url": "/images/ev-highlight-01.jpg",
                    "order": 1
                },
                {
                    "eyebrow": "Members only",
                    "title": "Double rewards on festival nights",
                    "subtitle": "Earn twice the points on dining and retail when you check in after 6 PM.",
                    "cta": "Join the club",
                    "href": "/contact",
                    "image_url": "/images/ev-highlight-02.jpg",
                    "order": 2
                }
            ]
            for h in highlights:
                EventHighlight.objects.create(**h)
            self.stdout.write(self.style.SUCCESS("Created EventHighlight items"))

        # 3. Featured Events
        if not FeaturedEvent.objects.exists():
            featured = [
                {
                    "title": "Magneto Spring Gala",
                    "tag": "Gala · Atrium",
                    "day": "22",
                    "month": "Apr",
                    "time": "7:00 PM onwards",
                    "description": "Black-tie optional, live orchestra, and a chef’s table preview of summer menus from twelve signature restaurants.",
                    "image_url": "/images/ev-feature-01.jpg",
                    "order": 1
                },
                {
                    "title": "Neon Nights Runway",
                    "tag": "Fashion · Live",
                    "day": "05",
                    "month": "May",
                    "time": "8:30 PM",
                    "description": "Regional couture meets global streetwear—closing show with a drone light sequence above the central dome.",
                    "image_url": "/images/ev-feature-02.jpg",
                    "order": 2
                }
            ]
            for f in featured:
                FeaturedEvent.objects.create(**f)
            self.stdout.write(self.style.SUCCESS("Created FeaturedEvent items"))

        # 4. Upcoming Events
        if not UpcomingEvent.objects.exists():
            upcoming = [
                {
                    "title": "Spring Runway Live",
                    "day": "18",
                    "month": "Apr",
                    "tag": "Fashion",
                    "image_url": "/images/ev-upcoming-01.jpg",
                    "description": "Front-row energy with regional designers, live styling, and limited pop-up capsules.",
                    "order": 1
                },
                {
                    "title": "Jazz Under the Dome",
                    "day": "25",
                    "month": "Apr",
                    "tag": "Music",
                    "image_url": "/images/ev-upcoming-02.jpg",
                    "description": "An intimate evening of acoustic jazz, sparkling lights, and chef-curated small plates.",
                    "order": 2
                },
                {
                    "title": "Design & Tech Salon",
                    "day": "28",
                    "month": "Apr",
                    "tag": "Culture",
                    "image_url": "/images/ev-upcoming-03.jpg",
                    "description": "Panel talks, AR installations, and meet-the-maker demos across Level 2 galleries.",
                    "order": 3
                },
                {
                    "title": "Family Fest Weekend",
                    "day": "02",
                    "month": "May",
                    "tag": "Kids & family",
                    "image_url": "/images/ev-upcoming-04.jpg",
                    "description": "Interactive workshops, character parades, and safe play zones across the central atrium.",
                    "order": 4
                },
                {
                    "title": "Night Market Luxe",
                    "day": "10",
                    "month": "May",
                    "tag": "Lifestyle",
                    "image_url": "/images/ev-upcoming-05.jpg",
                    "description": "Artisan makers, gourmet bites, and late-night shopping with live DJs until midnight.",
                    "order": 5
                },
                {
                    "title": "Summer Wine Walk",
                    "day": "17",
                    "month": "May",
                    "tag": "Dining",
                    "image_url": "/images/ev-upcoming-06.jpg",
                    "description": "Guided tasting route with sommelier notes and small plates from Magneto’s wine partners.",
                    "order": 6
                }
            ]
            for u in upcoming:
                UpcomingEvent.objects.create(**u)
            self.stdout.write(self.style.SUCCESS("Created UpcomingEvent items"))

        self.stdout.write(self.style.SUCCESS("All Events Page initial data seeded successfully!"))
