from django.core.management.base import BaseCommand
from magneto_app.seed_utils import get_or_create_file
from magneto_app.models import (
    HeroSectionHome,
    IconicBoutiqueSection,
    IconicBoutiqueBrand,
    ExtraordinarySection,
    ExtraordinaryExperience,
    VideoShowcaseSection,
    DiningSection,
    DiningSpot,
    NewsletterSection,
    NewsletterMarqueeItem
)

class Command(BaseCommand):
    help = "Seeds initial data for the Magneto Mall Home Page"

    def handle(self, *args, **kwargs):
        self.stdout.write("Seeding Magneto Mall Home Page data...")

        # 1. Hero Section
        if not HeroSectionHome.objects.exists():
            HeroSectionHome.objects.create(
                tagline="Curated Luxury",
                title="The Magneto <br /> Experience",
                subtitle="Discover a world where architectural grandeur meets exclusive designer collections. Your journey into high-end retail excellence starts here.",
                btn1_text="Explore Collections",
                btn1_link="#",
                btn2_text="Book Concierge",
                btn2_link="#",
                stat1_number="120+",
                stat1_label="Stores",
                stat2_number="30+",
                stat2_label="Dining Spots",
                stat3_number="4K",
                stat3_label="Cinemaplex",
                image1_url=get_or_create_file("/hero-mall-light.png", "hero", "hero_light"),
                image2_url=get_or_create_file("/hero-mall.png", "hero", "hero_dark"),
                image3_url=get_or_create_file("/luxury_coffee.png", "hero", "hero_coffee"),
            )
            self.stdout.write(self.style.SUCCESS("Created HeroSectionHome"))

        # 2. Iconic Boutiques Section & Brands
        if not IconicBoutiqueSection.objects.exists():
            IconicBoutiqueSection.objects.create(
                tag="The Collection",
                title="Iconic <span>Boutiques</span>",
                subtitle="Experience the pinnacle of craftsmanship, heritage, and design."
            )
            self.stdout.write(self.style.SUCCESS("Created IconicBoutiqueSection"))

        if not IconicBoutiqueBrand.objects.exists():
            brands = [
                {
                    "name": "ROLEX",
                    "category": "Swiss Luxury",
                    "description": "Mastering the art of watchmaking since 1905.",
                    "image_url": "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=800",
                    "font_family": "'Times New Roman', serif",
                    "letter_spacing": "0px",
                    "font_weight": "normal",
                    "font_style": "normal",
                    "order": 1
                },
                {
                    "name": "RADO",
                    "category": "Master of Materials",
                    "description": "Creating watches of everlasting beauty since 1917.",
                    "image_url": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=800",
                    "font_family": "Arial, sans-serif",
                    "letter_spacing": "4px",
                    "font_weight": "normal",
                    "font_style": "normal",
                    "order": 2
                },
                {
                    "name": "PRADA",
                    "category": "Milano 1913",
                    "description": "Defining modern luxury through bold innovation.",
                    "image_url": "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
                    "font_family": "'Trebuchet MS', sans-serif",
                    "letter_spacing": "0px",
                    "font_weight": "900",
                    "font_style": "normal",
                    "order": 3
                },
                {
                    "name": "GUCCI",
                    "category": "Italian Heritage",
                    "description": "The perfect fusion of tradition and contemporary style.",
                    "image_url": "https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?auto=format&fit=crop&q=80&w=800",
                    "font_family": "'Times New Roman', serif",
                    "letter_spacing": "6px",
                    "font_weight": "normal",
                    "font_style": "normal",
                    "order": 4
                },
                {
                    "name": "Cartier",
                    "category": "Jeweller of Kings",
                    "description": "Timeless elegance, crafted for the extraordinary.",
                    "image_url": "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800",
                    "font_family": "'Georgia', serif",
                    "letter_spacing": "2px",
                    "font_weight": "normal",
                    "font_style": "italic",
                    "order": 5
                }
            ]
            for b in brands:
                b["image_url"] = get_or_create_file(b["image_url"], "brands", b["name"])
                IconicBoutiqueBrand.objects.create(**b)
            self.stdout.write(self.style.SUCCESS("Created IconicBoutiqueBrand items"))

        # 3. Discover Extraordinary Section & Experiences
        if not ExtraordinarySection.objects.exists():
            ExtraordinarySection.objects.create(
                tag="Premium Services",
                title="Discover The <span>Extraordinary</span>"
            )
            self.stdout.write(self.style.SUCCESS("Created ExtraordinarySection"))

        if not ExtraordinaryExperience.objects.exists():
            experiences = [
                {
                    "title": "Luxury Brands",
                    "icon": "🛍️",
                    "description": "Shop from a curated collection of the world's most prestigious fashion houses and boutiques under one elegant roof.",
                    "link_text": "Explore Boutiques",
                    "link_url": "#",
                    "image_url": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
                    "order": 1
                },
                {
                    "title": "Fine Dining",
                    "icon": "🍷",
                    "description": "Savor culinary masterpieces crafted by renowned chefs in atmospheric restaurants featuring diverse global cuisines.",
                    "link_text": "Reserve Table",
                    "link_url": "#",
                    "image_url": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200&auto=format&fit=crop",
                    "order": 2
                },
                {
                    "title": "Entertainment",
                    "icon": "🎬",
                    "description": "Immerse yourself in our premier 4K cinemaplex, featuring ultra-plush seating, gourmet snacks, and immersive sound.",
                    "link_text": "View Showtimes",
                    "link_url": "#",
                    "image_url": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1920&q=80",
                    "order": 3
                }
            ]
            for exp in experiences:
                exp["image_url"] = get_or_create_file(exp["image_url"], "experiences", exp["title"])
                ExtraordinaryExperience.objects.create(**exp)
            self.stdout.write(self.style.SUCCESS("Created ExtraordinaryExperience items"))

        # 4. YouTube Video Showcase Section
        if not VideoShowcaseSection.objects.exists():
            VideoShowcaseSection.objects.create(
                tag="Visual Journal",
                title="Watch Magneto <span>In Motion</span>",
                description="A cinematic preview of the atmosphere, arrival experience, and curated energy that defines the Magneto Mall story.",
                youtube_embed_url="https://www.youtube.com/embed/eEiHKZC78wU",
                pills="Architecture tours, Lifestyle moments, Retail energy"
            )
            self.stdout.write(self.style.SUCCESS("Created VideoShowcaseSection"))

        # 5. Food & Dining Section & Spots
        if not DiningSection.objects.exists():
            DiningSection.objects.create(
                title="Culinary <span>Delights</span>",
                subtitle="From quick bites to gourmet meals, discover something for every palate."
            )
            self.stdout.write(self.style.SUCCESS("Created DiningSection"))

        if not DiningSpot.objects.exists():
            spots = [
                {
                    "title": "Le Petit Château",
                    "tag": "Signature Dining",
                    "description": "Experience ultra-luxury French cuisine in a romantic bistro setting, featuring exquisite dishes and world-class wines.",
                    "image_url": "/french_bistro.png",
                    "link": "#",
                    "order": 1
                },
                {
                    "title": "Sora Sushi",
                    "tag": "Zen Culinary",
                    "description": "High-end minimalist Japanese sushi bar offering a serene luxury dining experience.",
                    "image_url": "/japanese_sushi.png",
                    "link": "#",
                    "order": 2
                },
                {
                    "title": "The Gilded Bean",
                    "tag": "Premium Café",
                    "description": "A modern chic patisserie with colorful pastries and elegant gold-accented seating.",
                    "image_url": "/luxury_coffee.png",
                    "link": "#",
                    "order": 3
                },
                {
                    "title": "Veranda Grill",
                    "tag": "Coastal Vibe",
                    "description": "Lush Mediterranean terrace providing sunset views and fresh, vibrant coastal dishes.",
                    "image_url": "/mediterranean_grill.png",
                    "link": "#",
                    "order": 4
                }
            ]
            for s in spots:
                s["image_url"] = get_or_create_file(s["image_url"], "dining", s["title"])
                DiningSpot.objects.create(**s)
            self.stdout.write(self.style.SUCCESS("Created DiningSpot items"))

        # 6. Newsletter Subscription Section
        if not NewsletterSection.objects.exists():
            NewsletterSection.objects.create(
                tag="Stay Connected",
                title="Don’t miss a moment.",
                description="Get updates on live events, seasonal celebrations, and exclusive experiences at Magneto Mall."
            )
            self.stdout.write(self.style.SUCCESS("Created NewsletterSection"))

        if not NewsletterMarqueeItem.objects.exists():
            items = [
                {
                    "text": "Coming soon: rooftop cinema",
                    "icon": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="w-5 h-5"><path d="M9 7.5v9l8-4.5-8-4.5Z" fill="currentColor" /><path d="M4.5 5.5h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Zm.8 2v9h13.4v-9H5.3Z" fill="currentColor" opacity="0.55" /></svg>',
                    "order": 1
                },
                {
                    "text": "Designer pop-ups",
                    "icon": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="w-5 h-5"><path d="M12 3.5l1.9 4 4.4.6-3.2 3.1.8 4.3L12 13.4 8.1 15.5l.8-4.3-3.2-3.1 4.4-.6L12 3.5Z" fill="currentColor" /></svg>',
                    "order": 2
                },
                {
                    "text": "Live weekend performances",
                    "icon": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="w-5 h-5"><path d="M9 18.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" fill="currentColor" /><path d="M15 16.9V6h2v8.9a2.25 2.25 0 1 1-2-1.99Z" fill="currentColor" opacity="0.7" /><path d="M17 6.5 12 7.7v4.4l5-1.2V6.5Z" fill="currentColor" opacity="0.45" /></svg>',
                    "order": 3
                },
                {
                    "text": "Festival dining edits",
                    "icon": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="w-5 h-5"><path d="M12 4.2 13.8 9l5 .3-3.9 3.1 1.3 4.9L12 14.6l-4.2 2.7 1.3-4.9-3.9-3.1 5-.3L12 4.2Z" fill="currentColor" /></svg>',
                    "order": 4
                }
            ]
            for it in items:
                it["icon"] = get_or_create_file(it["icon"], "marquee_icons", it["text"])
                NewsletterMarqueeItem.objects.create(**it)
            self.stdout.write(self.style.SUCCESS("Created NewsletterMarqueeItem items"))

        self.stdout.write(self.style.SUCCESS("All Home Page initial data seeded successfully!"))
