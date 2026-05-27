from django.core.management.base import BaseCommand
from magneto_app.seed_utils import get_or_create_file
from magneto_app.models import (
    AboutHero,
    AboutMetric,
    AboutSplitSection,
    AboutStrip,
    AboutPillar,
    AboutGalleryImage,
    AboutCta
)

class Command(BaseCommand):
    help = "Seeds initial data for the Magneto Mall About Us Page"

    def handle(self, *args, **kwargs):
        self.stdout.write("Seeding Magneto Mall About Us Page data...")

        # 1. Hero
        if not AboutHero.objects.exists():
            AboutHero.objects.create(
                eyebrow="Since opening",
                pill="International · Member ICSC",
                title='A destination built for <br /> <span class="about-hero-accent">discerning curiosity</span>',
                lead="Magneto Mall unites global retail, elevated dining, and cultural programming in architecture conceived as a contemporary gallery—open, luminous, and unmistakably premium.",
                btn1_text="Our story",
                btn1_link="#about-intro",
                btn2_text="Partner with us",
                btn2_link="/contact"
            )
            self.stdout.write(self.style.SUCCESS("Created AboutHero"))
        else:
            self.stdout.write("AboutHero already exists.")

        # 2. Metrics
        if not AboutMetric.objects.exists():
            metrics = [
                {"value": "200+", "label": "Boutiques & brands", "order": 1},
                {"value": "5", "label": "Retail levels", "order": 2},
                {"value": "2.4M", "label": "Annual visits", "order": 3},
                {"value": "450k", "label": "Sq ft of experience", "order": 4},
            ]
            for m in metrics:
                AboutMetric.objects.create(**m)
            self.stdout.write(self.style.SUCCESS("Created AboutMetric items"))
        else:
            self.stdout.write("AboutMetric items already exist.")

        # 3. Splits
        if not AboutSplitSection.objects.exists():
            splits = [
                {
                    "kicker": "Introduction",
                    "title": "Designed as a living gallery",
                    "para1": "Every floorplate was modelled around clarity of movement: wide avenues, resting alcoves, and views that pull you toward discovery. We treat the mall not as a corridor of stores but as a curated public interior—where light, material, and sound are composed with the same rigour as a cultural institution.",
                    "para2": "That philosophy extends to partnerships: we work closely with brands on façades, pop-ups, and seasonal narratives so the environment always feels intentional, never generic.",
                    "image_url": "/images/ab-v2-split-a.jpg",
                    "is_reverse": False,
                    "order": 1
                },
                {
                    "kicker": "Vision",
                    "title": "Global standards, local soul",
                    "para1": "Our benchmark is the world’s leading retail capitals—yet Magneto is rooted in this community. We programme music, art, and family weekends that reflect regional talent alongside international touring acts.",
                    "para2": "Sustainability and longevity inform our operations: efficient building systems, waste partnerships with our kitchens, and a continuous refresh of the tenant mix so the destination stays relevant for decades, not seasons.",
                    "image_url": "/images/ab-v2-split-b.jpg",
                    "is_reverse": True,
                    "order": 2
                }
            ]
            for s in splits:
                s["image_url"] = get_or_create_file(s["image_url"], "about", f"split_{s['order']}")
                AboutSplitSection.objects.create(**s)
            self.stdout.write(self.style.SUCCESS("Created AboutSplitSection items"))
        else:
            self.stdout.write("AboutSplitSection items already exist.")

        # 4. Strip
        if not AboutStrip.objects.exists():
            AboutStrip.objects.create(
                kicker="Experience",
                title="Arrive once, stay through the day",
                text="Morning coffee on the terrace, midday appointments in private suites, an afternoon exhibition, dinner with skyline views, and a late screening—Magneto is orchestrated so time slows down and every hour has its own texture."
            )
            self.stdout.write(self.style.SUCCESS("Created AboutStrip"))
        else:
            self.stdout.write("AboutStrip already exists.")

        # 5. Pillars
        if not AboutPillar.objects.exists():
            pillars = [
                {
                    "title": "Global retail edit",
                    "text": "Flagship and mono-brand spaces chosen for craft, scarcity, and relevance to our city.",
                    "image_url": "/images/ab-v2-f1.jpg",
                    "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21m9-12V5.25A2.25 2.25 0 0015.75 3h-7.5A2.25 2.25 0 006 5.25V9m12 0H6m12 0h1.5m-15 0H3m15 0v6.75A2.25 2.25 0 0115.75 21h-7.5A2.25 2.25 0 006 15.75V9" /></svg>',
                    "order": 1
                },
                {
                    "title": "Hospitality woven in",
                    "text": "Chef-led dining, sommelier bars, and quiet lounges between shopping chapters.",
                    "image_url": "/images/ab-v2-f2.jpg",
                    "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" /></svg>',
                    "order": 2
                },
                {
                    "title": "Evenings that extend",
                    "text": "Cinemas, live stages, and late-night terraces—Magneto after dark feels like a second destination.",
                    "image_url": "/images/ab-v2-f3.jpg",
                    "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>',
                    "order": 3
                },
                {
                    "title": "Service as standard",
                    "text": "Concierge, personal shopping, valet, and family amenities—luxury is also how you are treated.",
                    "image_url": "/images/ab-v2-f4.jpg",
                    "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>',
                    "order": 4
                }
            ]
            for p in pillars:
                p["image_url"] = get_or_create_file(p["image_url"], "about_pillars", f"pillar_img_{p['order']}")
                p["icon"] = get_or_create_file(p["icon"], "about_pillars_icons", f"pillar_icon_{p['order']}")
                AboutPillar.objects.create(**p)
            self.stdout.write(self.style.SUCCESS("Created AboutPillar items"))
        else:
            self.stdout.write("AboutPillar items already exist.")

        # 6. Gallery
        if not AboutGalleryImage.objects.exists():
            gallery = [
                {"image_url": "/images/ab-v2-g1.jpg", "alt_text": "Minimal interior with sculptural staircase", "is_tall": True, "order": 1},
                {"image_url": "/images/ab-v2-g2.jpg", "alt_text": "Bright open interior with large windows", "is_tall": False, "order": 2},
                {"image_url": "/images/ab-v2-g3.jpg", "alt_text": "Contemporary living space with designer furnishings", "is_tall": False, "order": 3},
            ]
            for g in gallery:
                g["image_url"] = get_or_create_file(g["image_url"], "about_gallery", f"gallery_{g['order']}")
                AboutGalleryImage.objects.create(**g)
            self.stdout.write(self.style.SUCCESS("Created AboutGalleryImage items"))
        else:
            self.stdout.write("AboutGalleryImage items already exist.")

        # 7. CTA
        if not AboutCta.objects.exists():
            AboutCta.objects.create(
                title="Plan your next chapter with us",
                text="Leasing, activations, press, and guest services—reach the team that shapes Magneto every day.",
                btn_text="Contact concierge",
                btn_link="/contact"
            )
            self.stdout.write(self.style.SUCCESS("Created AboutCta"))
        else:
            self.stdout.write("AboutCta already exists.")

        self.stdout.write(self.style.SUCCESS("All About Us Page initial data seeded successfully!"))
