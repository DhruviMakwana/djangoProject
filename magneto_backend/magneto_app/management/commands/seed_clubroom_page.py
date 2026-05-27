from django.core.management.base import BaseCommand
from magneto_app.seed_utils import get_or_create_file
from magneto_app.models import (
    ClubroomHero,
    ClubroomMarqueeItem,
    ClubroomFeaturedHeader,
    ClubroomFeaturedNight,
    ClubroomHighlightsHeader,
    ClubroomHighlight,
    ClubroomVenueSection,
    ClubroomVenueItem,
    ClubroomCta
)

class Command(BaseCommand):
    help = "Seeds initial data for the Magneto Mall Clubroom Page"

    def handle(self, *args, **kwargs):
        self.stdout.write("Seeding Magneto Mall Clubroom Page data...")

        # 1. Hero
        if not ClubroomHero.objects.exists():
            ClubroomHero.objects.create(
                pill1="Level 5 - After dark",
                pill2="Dress smart - 21+",
                title_prefix="Magneto",
                title_glow="Club Room",
                lead="A nightlife destination with bars, wine rooms, private booths, and a main-floor club designed for late dinners, DJ nights, and bottle service.",
                btn1_text="Reserve a table",
                btn1_link="/contact",
                btn2_text="Tonight's lineup",
                btn2_link="#club-featured"
            )
            self.stdout.write(self.style.SUCCESS("Created ClubroomHero"))
        else:
            self.stdout.write("ClubroomHero already exists.")

        # 2. Marquee Items
        if not ClubroomMarqueeItem.objects.exists():
            marquee_items = [
                "Resident DJ sets",
                "Bottle service",
                "Private booths",
                "Champagne lounge",
                "Late kitchen",
                "Guest list"
            ]
            for idx, item in enumerate(marquee_items, 1):
                ClubroomMarqueeItem.objects.create(text=item, order=idx)
            self.stdout.write(self.style.SUCCESS("Created ClubroomMarqueeItem items"))
        else:
            self.stdout.write("ClubroomMarqueeItem items already exist.")

        # 3. Featured Header
        if not ClubroomFeaturedHeader.objects.exists():
            ClubroomFeaturedHeader.objects.create(
                kicker="Featured nights",
                title="Experiences that own the weekend",
                lead="Programming, service, and sound are treated like part of the venue experience, not a side note."
            )
            self.stdout.write(self.style.SUCCESS("Created ClubroomFeaturedHeader"))
        else:
            self.stdout.write("ClubroomFeaturedHeader already exists.")

        # 4. Featured Nights
        if not ClubroomFeaturedNight.objects.exists():
            featured_nights = [
                {
                    "title": "Resident DJ nights",
                    "tag": "Thu-Sat - Late",
                    "description": "House, disco, and club edits on a tuned sound system with table service that keeps the energy moving all night.",
                    "image_url": "https://images.unsplash.com/photo-1768981076552-a2c33cec3564?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
                    "order": 1
                },
                {
                    "title": "Live lounge sessions",
                    "tag": "Sundays - 8 PM",
                    "description": "Curated live sets, vocal performances, and low-light cocktails for guests who want the room to feel intimate.",
                    "image_url": "https://images.unsplash.com/photo-1766844649151-f671c0ec206d?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
                    "order": 2
                },
                {
                    "title": "Signature theme nights",
                    "tag": "Seasonal",
                    "description": "Dress codes, artist-led programming, and special event production built for launch nights and high-energy weekends.",
                    "image_url": "https://images.unsplash.com/photo-1770541025973-dfc3c4c23fad?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
                    "order": 3
                }
            ]
            for fn in featured_nights:
                fn["image_url"] = get_or_create_file(fn["image_url"], "clubroom", f"feat_{fn['order']}")
                ClubroomFeaturedNight.objects.create(**fn)
            self.stdout.write(self.style.SUCCESS("Created ClubroomFeaturedNight items"))
        else:
            self.stdout.write("ClubroomFeaturedNight items already exist.")

        # 5. Highlights Header
        if not ClubroomHighlightsHeader.objects.exists():
            ClubroomHighlightsHeader.objects.create(
                kicker="The standard",
                title="Drinks, ambience, seating",
                lead="Three reasons guests stay longer, book again, and bring a bigger group next time."
            )
            self.stdout.write(self.style.SUCCESS("Created ClubroomHighlightsHeader"))
        else:
            self.stdout.write("ClubroomHighlightsHeader already exists.")

        # 6. Highlights
        if not ClubroomHighlight.objects.exists():
            highlights = [
                {
                    "title": "Signature pours",
                    "text": "Champagne, rare spirits, and classic cocktails served table-side with a bar team that knows the room.",
                    "image_url": "https://images.unsplash.com/photo-1750124933194-e021f47b5f8b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
                    "order": 1
                },
                {
                    "title": "Late-night ambience",
                    "text": "Moody lighting, velvet finishes, and a visual identity that feels polished without overpowering the music.",
                    "image_url": "https://images.unsplash.com/photo-1764581659095-ad0447049ce0?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
                    "order": 2
                },
                {
                    "title": "Booths and private corners",
                    "text": "Semi-private seating, clear views of the stage, and hosts who keep service smooth from first pour to last call.",
                    "image_url": "https://images.unsplash.com/photo-1745052825406-06c1a649978c?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
                    "order": 3
                }
            ]
            for h in highlights:
                h["image_url"] = get_or_create_file(h["image_url"], "clubroom_hl", f"hl_{h['order']}")
                ClubroomHighlight.objects.create(**h)
            self.stdout.write(self.style.SUCCESS("Created ClubroomHighlight items"))
        else:
            self.stdout.write("ClubroomHighlight items already exist.")

        # 7. Venue Sections and Items
        if not ClubroomVenueSection.objects.exists():
            # Bars Section
            bars_sec = ClubroomVenueSection.objects.create(
                kicker="Bars",
                title="Bar concepts with character",
                lead="Multiple bar moods across the Club Room, from high-energy cocktails to quieter places to start the night.",
                order=1
            )
            ClubroomVenueItem.objects.create(
                section=bars_sec,
                name="Velvet Bar",
                vibe="Cocktail lounge - main floor",
                desc="Craft cocktails, polished service, and a warm seating mix that works for arrivals and first rounds.",
                image_url=get_or_create_file("https://images.unsplash.com/photo-1724451344847-a66bb8a5ad70?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000", "clubroom_venue", "velvet_bar"),
                order=1
            )
            ClubroomVenueItem.objects.create(
                section=bars_sec,
                name="Courtyard Terrace",
                vibe="Open air - DJ adjacent",
                desc="An outdoor spill-out space for pre-drinks, small groups, and the kind of table service that keeps people lingering.",
                image_url=get_or_create_file("https://images.unsplash.com/photo-1635592230877-8f2d03b8907b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000", "clubroom_venue", "courtyard_terrace"),
                order=2
            )

            # Wine Section
            wine_sec = ClubroomVenueSection.objects.create(
                kicker="Wine",
                title="Wine-led evenings",
                lead="A calmer corner of the venue for premium bottles, conversation, and more personal service.",
                order=2
            )
            ClubroomVenueItem.objects.create(
                section=wine_sec,
                name="Reserve Room",
                vibe="Old World focus",
                desc="A wine-forward setting for Burgundy, Piedmont, and by-the-glass pours selected by the sommelier team.",
                image_url=get_or_create_file("https://images.unsplash.com/photo-1766267190666-5d49e5a9c2a7?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000", "clubroom_venue", "reserve_room"),
                order=1
            )
            ClubroomVenueItem.objects.create(
                section=wine_sec,
                name="Cellar Lounge",
                vibe="Natural wines and late snacks",
                desc="Low-intervention bottles, softer music, and a tucked-away feel for guests who want a slower pace.",
                image_url=get_or_create_file("https://images.unsplash.com/photo-1739433437912-cca661ba902f?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000", "clubroom_venue", "cellar_lounge"),
                order=2
            )

            self.stdout.write(self.style.SUCCESS("Created ClubroomVenueSection and ClubroomVenueItem items"))
        else:
            self.stdout.write("ClubroomVenueSection items already exist.")

        # 8. CTA
        if not ClubroomCta.objects.exists():
            ClubroomCta.objects.create(
                title="Buyouts & brand nights",
                text="Full-floor takeovers, launch parties, and artist after-events with production, security, and hospitality managed through one Magneto desk.",
                btn_text="Plan an event",
                btn_link="/contact"
            )
            self.stdout.write(self.style.SUCCESS("Created ClubroomCta"))
        else:
            self.stdout.write("ClubroomCta already exists.")

        self.stdout.write(self.style.SUCCESS("All Clubroom Page initial data seeded successfully!"))
