"""
Apply Magneto Mall presentation content + /images/ppt assets to CMS models.
Run after: python scripts/extract_ppt_assets.py (or bundled extract on run)
"""
import os
import zipfile
import re
from datetime import datetime

from django.core.management.base import BaseCommand
from django.utils import timezone

from magneto_app.seed_utils import get_or_create_file
from magneto_app.mall_photos import (
    ATRIUM_MULTI,
    EXTERIOR,
    HOME_HERO_1 as MALL_EXTERIOR_HERO,
)
from magneto_app.models import (
    HeroSectionHome,
    IconicBoutiqueSection,
    IconicBoutiqueBrand,
    ExtraordinarySection,
    ExtraordinaryExperience,
    VideoShowcaseSection,
    DiningSection,
    NewsletterSection,
    NewsletterMarqueeItem,
    AboutHero,
    AboutMetric,
    AboutOverviewFootnote,
    AboutSplitSection,
    AboutHighlightSection,
    AboutHighlightCard,
    EventHero,
    EventHighlight,
    FeaturedEvent,
    UpcomingEvent,
    OfficesHero,
    OfficesSplitSection,
    ContactHero,
    ContactReachInfo,
    ContactDepartment,
    ContactBottomCta,
    ContactMarqueeItem,
    ContactStat,
)

PPT_PATH = r"C:\Users\user\Downloads\Magneto Mall Presentation .pptx_20260527_202254_0000.pptx"
PPT_PUBLIC = "/images/ppt"


def ppt(slide, idx=1):
    """Public path for extracted slide image."""
    base = f"{PPT_PUBLIC}/slide{slide:02d}_{idx}"
    for ext in (".jpg", ".png", ".jpeg"):
        path = f"{base}{ext}"
        frontend_public = os.path.abspath(
            os.path.join(os.path.dirname(__file__), "..", "..", "Frontend", "public", path.lstrip("/"))
        )
        if os.path.isfile(frontend_public):
            return path
    return f"{base}.jpg"


def media_path(public_path, category, name):
    return get_or_create_file(public_path, category, name)


class Command(BaseCommand):
    help = "Updates site CMS content from Magneto Mall presentation (PPT)"

    def add_arguments(self, parser):
        parser.add_argument(
            "--extract-images",
            action="store_true",
            help="Re-extract PPT images into Frontend/public/images/ppt before seeding",
        )

    def handle(self, *args, **options):
        if options["extract_images"]:
            self._extract_images()

        self.stdout.write("Applying presentation content to website...")
        self._seed_home()
        self._seed_about()
        self._seed_events()
        # Services & Privacy: left unchanged — use seed_services_page / seed_privacy_page
        self._seed_offices()
        self._seed_contact()
        self.stdout.write(self.style.SUCCESS("Presentation content applied. Re-run Frontend to see changes."))

    def _extract_images(self):
        script = os.path.abspath(
            os.path.join(os.path.dirname(__file__), "..", "..", "scripts", "extract_ppt_assets.py")
        )
        if os.path.isfile(script):
            import runpy

            runpy.run_path(script, run_name="__main__")
            self.stdout.write("Extracted PPT images.")
        else:
            self.stdout.write(self.style.WARNING("extract_ppt_assets.py not found; using existing /images/ppt files."))

    def _seed_home(self):
        hero_fields = {
            "tagline": "Pride of Raipur",
            "title": "A landmark, <br /> thoughtfully redefined",
            "subtitle": "An architectural expression of elegance and intent—symbolising the next chapter of premium retail and lifestyle in Central India.",
            "btn1_text": "Explore the mall",
            "btn1_link": "/store",
            "btn2_text": "Partner with us",
            "btn2_link": "/contact",
            "stat1_number": "100th",
            "stat1_label": "Lifestyle store",
            "stat2_number": "250K+",
            "stat2_label": "Social followers",
            "stat3_number": "Best",
            "stat3_label": "Mall · Central India",
            "image1_url": media_path(ppt(2, 1), "hero", "ppt_hero_1"),
            "image2_url": None,
            "image3_url": None,
        }
        hero = HeroSectionHome.objects.first()
        if hero:
            for k, v in hero_fields.items():
                setattr(hero, k, v)
            hero.save()
        else:
            HeroSectionHome.objects.create(**hero_fields)

        section = IconicBoutiqueSection.objects.first()
        if not section:
            section = IconicBoutiqueSection.objects.create(
                tag="Landmark Achievement",
                title="Curated <span>Diversity</span>",
                subtitle="From fast fashion to slow, handcrafted textiles—Magneto speaks to every style sensibility under one roof.",
            )
        section.tag = "Premium Retail"
        section.title = "Host to Central India's Finest Brands"
        section.subtitle = (
            "Global sportswear, beauty leaders, and lifestyle icons — Magneto curates the brands "
            "Raipur shops first, under one landmark roof on G.E. Road."
        )
        section.save()

        exp_section = ExtraordinarySection.objects.first()
        if not exp_section:
            exp_section = ExtraordinarySection.objects.create(
                tag="Recognized Excellence",
                title="Discover The <span>Extraordinary</span>",
            )
        exp_section.tag = "Recognized Excellence"
        exp_section.title = "Discover The <span>Extraordinary</span>"
        exp_section.save()

        ExtraordinaryExperience.objects.all().delete()
        experiences = [
            {
                "title": "Landmark Achievement",
                "icon": "🏆",
                "description": "Lifestyle's 100th store launch at Magneto—proof of our stature as a premier retail destination.",
                "link_text": "Explore stores",
                "link_url": "/store",
                "image_url": ppt(10, 1),
                "order": 1,
            },
            {
                "title": "Best Mall · Central India",
                "icon": "⭐",
                "description": "Recognized for unparalleled retail standards and visitor experience across the region.",
                "link_text": "Our story",
                "link_url": "/about",
                "image_url": ppt(4, 2),
                "order": 2,
            },
            {
                "title": "Community Impact",
                "icon": "🤝",
                "description": "Community impact recognition—retail that engages, inspires, and gives back to Raipur.",
                "link_text": "See events",
                "link_url": "/events",
                "image_url": ppt(14, 2),
                "order": 3,
            },
        ]
        for exp in experiences:
            exp["image_url"] = media_path(exp["image_url"], "experiences", exp["title"])
            ExtraordinaryExperience.objects.create(**exp)

        video = VideoShowcaseSection.objects.first()
        video_fields = {
            "tag": "Driving Growth",
            "title": "Marketing That <span>Moves</span>",
            "description": (
                "At Magneto, we don't just host brands—we build their stories through powerful marketing, "
                "high-energy events, and a dynamic creator ecosystem that drives measurable impact."
            ),
            "youtube_embed_url": "https://www.youtube.com/embed/eEiHKZC78wU",
            "pills": "Influencer ecosystem, Heavy digital presence, Monthly calendar",
        }
        if video:
            for k, v in video_fields.items():
                setattr(video, k, v)
            video.save()
        else:
            VideoShowcaseSection.objects.create(**video_fields)

        dining = DiningSection.objects.first()
        if dining:
            dining.title = "Culinary <span>Delights</span>"
            dining.subtitle = (
                "From the premium brands to the amazing food court, Magneto gives you an experience "
                "you won't find anywhere else in Central India."
            )
            dining.save()

        NewsletterMarqueeItem.objects.all().delete()
        marquee = [
            ("Followers: 250K+", 1),
            ("Avg. reach: 80K per post", 2),
            ("Avg. views: 150K per reel", 3),
            ("Seasonal festivals & atrium décor", 4),
        ]
        for text, order in marquee:
            NewsletterMarqueeItem.objects.create(text=text, icon="", order=order)

        ns = NewsletterSection.objects.first()
        if ns:
            ns.tag = "Stay Connected"
            ns.title = "The pulse of the city."
            ns.description = (
                "Every visit brings a new event or store to discover—Magneto keeps things exciting and fresh."
            )
            ns.save()

        self.stdout.write(self.style.SUCCESS("  Home"))

    def _seed_about(self):
        hero = AboutHero.objects.first()
        about_banner = media_path(MALL_EXTERIOR_HERO, "about", "exterior_dusk_hero")
        about_hero_fields = {
            "eyebrow": "Avinash Group",
            "pill": "29+ Years of Excellence · Since 1996",
            "title": 'Pride of Raipur, <br /><span class="about-hero-accent">built on trust</span>',
            "lead": (
                "Founded in 1996, Avinash Group's journey is built on trust, transparency, quality, and timely delivery. "
                "Magneto The Mall is the landmark expression of that vision—redefining premium retail and lifestyle in Central India."
            ),
            "btn1_text": "Contact us",
            "btn1_link": "/contact",
            "btn2_text": "Contact us",
            "btn2_link": "/contact",
            "banner_image_url": about_banner,
            "show_banner_content": True,
        }
        if hero:
            for k, v in about_hero_fields.items():
                setattr(hero, k, v)
            hero.save()
        else:
            AboutHero.objects.create(**about_hero_fields)

        AboutMetric.objects.all().delete()
        for m in [
            {"value": "1M+", "label": "Sq. Ft. Retail & Entertainment", "section": "mall_overview", "order": 1},
            {"value": "3-4 Lakh+", "label": "Monthly High Bucket Shoppers", "section": "mall_overview", "order": 2},
            {"value": "G+6 Floors", "label": "reserved for Mall", "section": "mall_overview", "order": 3},
            {"value": "29+", "label": "Years of excellence", "section": "excellence", "order": 1},
            {"value": "60+", "label": "Landmark projects", "section": "excellence", "order": 2},
            {"value": "2Cr+", "label": "Sq ft developed", "section": "excellence", "order": 3},
            {"value": "250K+", "label": "Digital community", "section": "excellence", "order": 4},
        ]:
            AboutMetric.objects.create(**m)

        footnote = AboutOverviewFootnote.objects.first()
        footnote_text = "Retail + Offices + Co-working + Seminar Hall + Hotel"
        if footnote:
            footnote.text = footnote_text
            footnote.save()
        else:
            AboutOverviewFootnote.objects.create(text=footnote_text)

        AboutSplitSection.objects.all().delete()
        splits = [
            {
                "kicker": "Avinash Group",
                "title": "The most trusted real estate brand in Central India",
                "para1": (
                    "Vision: Redefining the skyline of Central India by building communities, not just structures."
                ),
                "para2": (
                    "Founded in 1996, our journey is built on a foundation of trust, transparency, quality, "
                    "and timely delivery. Magneto The Mall carries that same commitment—premium retail, "
                    "thoughtful architecture, and experiences designed for Raipur and the region."
                ),
                "image_url": EXTERIOR,
                "is_reverse": False,
                "order": 1,
            },
            {
                "kicker": "Pride of Raipur",
                "title": "A landmark, thoughtfully redefined",
                "para1": (
                    "An architectural expression of elegance and intent, symbolising the next chapter of "
                    "premium retail and lifestyle."
                ),
                "para2": (
                    "When celebrities visit Chhattisgarh, Magneto is where they choose to be seen—"
                    "a destination that shapes culture as much as commerce."
                ),
                "image_url": ATRIUM_MULTI,
                "is_reverse": True,
                "order": 2,
            },
        ]
        for s in splits:
            s["image_url"] = media_path(s["image_url"], "about", f"split_{s['order']}")
            AboutSplitSection.objects.create(**s)

        AboutHighlightCard.objects.all().delete()
        landmark_section, _ = AboutHighlightSection.objects.update_or_create(
            key=AboutHighlightSection.SECTION_LANDMARK,
            defaults={
                "heading": "Landmark Achievement",
                "intro": "",
                "order": 1,
                "image_url": media_path(ppt(10, 1), "about_highlights", "landmark_section_image"),
            },
        )
        landmark_section.order = 1
        landmark_section.save(update_fields=["order"])
        growth_section, _ = AboutHighlightSection.objects.update_or_create(
            key=AboutHighlightSection.SECTION_GROWTH,
            defaults={
                "heading": "Driving Growth",
                "order": 2,
                "intro": (
                    "At Magneto, we don't just host brands — we build their stories through powerful "
                    "marketing, high-energy events, and a dynamic creator ecosystem that drives measurable "
                    "impact. From seasonal festivals to immersive atrium décor that transforms every month, "
                    "every experience is designed to keep audiences engaged and coming back."
                ),
                "image_url": None,
            },
        )
        growth_section.order = 2
        growth_section.save(update_fields=["order"])

        landmark_cards = [
            (
                AboutHighlightSection.SECTION_LANDMARK,
                "Milestone Moment",
                "",
                (
                    "Lifestyle's 100th store launch at Magneto is a defining testament to the mall's "
                    "stature as a premier retail address in India."
                ),
                1,
            ),
            (
                AboutHighlightSection.SECTION_LANDMARK,
                "Best Mall — Central India",
                "Award",
                "Recognized for unparalleled retail standards and visitor experience across the region.",
                2,
            ),
            (
                AboutHighlightSection.SECTION_LANDMARK,
                "Community Impact Recognition",
                "",
                "Recognized for unparalleled retail standards and visitor experience across the region.",
                3,
            ),
            (
                AboutHighlightSection.SECTION_LANDMARK,
                "Curated Diversity",
                "",
                (
                    "From fast fashion to slow, handcrafted textiles — Magneto speaks to every style "
                    "sensibility under one roof."
                ),
                4,
            ),
        ]
        growth_cards = [
            (
                AboutHighlightSection.SECTION_GROWTH,
                "Monthly Calendar",
                "",
                (
                    "High-octane seasonal festivals and thematic Atrium Décor that transforms the mall's "
                    "personality every month, creating fresh reasons to visit."
                ),
                1,
            ),
            (
                AboutHighlightSection.SECTION_GROWTH,
                "Influencer Ecosystem",
                "",
                (
                    "Robust collaboration with Central India's top lifestyle and fashion influencers "
                    "to drive footfall and digital visibility."
                ),
                2,
            ),
            (
                AboutHighlightSection.SECTION_GROWTH,
                "Heavy Digital Presence",
                "",
                "Data-driven social media marketing with a massive local following.",
                3,
            ),
        ]
        for section, heading, subheading, content, order in landmark_cards + growth_cards:
            AboutHighlightCard.objects.create(
                section=section,
                heading=heading,
                subheading=subheading,
                content=content,
                order=order,
            )

        self.stdout.write(self.style.SUCCESS("  About"))

    def _seed_events(self):
        hero = EventHero.objects.first()
        event_banner = media_path("/images/ppt/slide09_1.jpg", "event_hero", "ppt_events_banner")
        if hero:
            hero.season = "Driving growth"
            hero.live_text = "250K+ followers · 80K avg reach"
            hero.eyebrow = "Events & activations"
            hero.title = "We build brands through experiences"
            hero.lead = (
                "Seasonal festivals, brand launches, live performances, and family activities inside "
                "Magneto The Mall — Raipur's destination for shopping and celebrations."
            )
            hero.banner_image_url = event_banner
            hero.show_banner_content = False
            hero.save()
        else:
            EventHero.objects.create(
                season="Driving growth",
                live_text="250K+ followers · 80K avg reach",
                eyebrow="Events & activations",
                title="We build brands through experiences",
                lead=(
                    "Seasonal festivals, brand launches, live performances, and family activities inside "
                    "Magneto The Mall — Raipur's destination for shopping and celebrations."
                ),
                banner_image_url=event_banner,
                show_banner_content=False,
            )

        EventHighlight.objects.all().delete()
        highlights = [
            {
                "eyebrow": "Seasonal celebrations",
                "title": "Festivals & themed weekends",
                "subtitle": (
                    "Diwali, Christmas, New Year, and summer holidays — the atrium transforms with décor, "
                    "music, and family-friendly programmes across the mall."
                ),
                "cta": "See upcoming events",
                "href": "#events-upcoming",
                "image_url": ppt(12, 5),
                "order": 1,
            },
            {
                "eyebrow": "Brand & store events",
                "title": "Launches, pop-ups & activations",
                "subtitle": (
                    "New store openings, fashion showcases, product launches, and partner events on the "
                    "mall floor — ideal for brands meeting Raipur shoppers in person."
                ),
                "cta": "Partner with us",
                "href": "/contact",
                "image_url": ppt(12, 6),
                "order": 2,
            },
            {
                "eyebrow": "Book & enquire",
                "title": "Plan your event at Magneto",
                "subtitle": (
                    "Exhibitions, brand evenings, mall activations, and partner pop-ups — share your brief "
                    "and our events team will follow up with dates and venue options."
                ),
                "cta": "Event booking enquiry",
                "href": "/events/enquire",
                "image_url": ppt(14, 2),
                "order": 3,
            },
        ]
        for h in highlights:
            h["image_url"] = media_path(h["image_url"], "event_hl", f"ppt_hl_{h['order']}")
            EventHighlight.objects.create(**h)

        FeaturedEvent.objects.all().delete()
        featured_seed = [
            {
                "title": "Celebrity's Favorite",
                "tag": "Magneto · Raipur",
                "event_date": timezone.make_aware(datetime(2026, 6, 1, 18, 0)),
                "time": "Evenings & appearances",
                "description": "When celebrities visit Chhattisgarh, Magneto is where they choose to be seen.",
                "image_url": media_path(ppt(13, 2), "event_featured", "ppt_celeb"),
                "order": 1,
            },
            {
                "title": "Fashion Week at Magneto",
                "tag": "Style · Runway",
                "event_date": timezone.make_aware(datetime(2026, 8, 15, 19, 0)),
                "time": "Evening showcases",
                "description": (
                    "Designer previews and runway moments on the mall floor — where Raipur's "
                    "fashion scene comes alive under the atrium lights."
                ),
                "image_url": media_path(ppt(15, 3), "event_featured", "ppt_fashion"),
                "order": 2,
            },
            {
                "title": "Live at the Atrium",
                "tag": "Music · Culture",
                "event_date": timezone.make_aware(datetime(2026, 10, 20, 18, 30)),
                "time": "Weekend performances",
                "description": (
                    "Regional artists, live bands, and cultural acts beneath Magneto's multi-level "
                    "atrium — programming that fills every level with energy."
                ),
                "image_url": media_path("/images/mall/atrium-multilevel-hero.jpg", "event_featured", "atrium_live"),
                "order": 3,
            },
        ]
        for row in featured_seed:
            FeaturedEvent.objects.create(**row)

        UpcomingEvent.objects.all().delete()
        upcoming = [
            (
                "Exhibitions & In-House Events",
                "Culture",
                ppt(14, 2),
                "Curated exhibitions and pop-up experiences across the atrium — art, makers, and mall-first launches.",
                1,
            ),
            (
                "Brand Meet-Up",
                "Brands",
                ppt(17, 2),
                "Meet-and-greets, influencer evenings, and partner storytelling on the Magneto stage.",
                2,
            ),
            (
                "Cultural Engagement",
                "Culture",
                ppt(19, 1),
                "Music, dance, and regional talent celebrating Central India's creative community.",
                3,
            ),
            (
                "Atrium Décor",
                "Seasonal",
                "/images/mall/atrium-multilevel-hero.jpg",
                "Thematic atrium décor that transforms the mall's personality every month.",
                4,
            ),
            (
                "CSR Activities",
                "Community",
                ppt(18, 4),
                "Community impact programmes and giving-back initiatives at Magneto.",
                5,
            ),
            (
                "Community & Collaborations",
                "Partners",
                ppt(14, 3),
                "Collaborations with creators, brands, and institutions across Raipur.",
                6,
            ),
        ]
        base_date = datetime(2026, 6, 8, 17, 0)
        for i, (title, tag, img, desc, order) in enumerate(upcoming):
            dt = base_date.replace(day=min(8 + (order - 1) * 5, 28))
            UpcomingEvent.objects.create(
                title=title,
                event_date=timezone.make_aware(dt),
                tag=tag,
                image_url=media_path(img, "event_upcoming", f"ppt_ev_{order}"),
                description=desc,
                order=order,
            )

        self.stdout.write(self.style.SUCCESS("  Events"))

    def _seed_offices(self):
        hero = OfficesHero.objects.first()
        if hero:
            hero.kicker = "Premium location"
            hero.title = "G.E. Road — Raipur's most coveted address"
            hero.lead = (
                "Unmatched visibility and footfall on Raipur's most coveted retail corridor—"
                "scale your brand with the best in Central India."
            )
            hero.save()

        splits = list(OfficesSplitSection.objects.order_by("order")[:1])
        if splits:
            s = splits[0]
            s.kicker = "Built-in audience"
            s.title = "Millions of visitors at your doorstep"
            s.para1 = (
                "Access a captive, high-intent shopper base of millions of annual visitors "
                "already shopping, dining, and celebrating at Magneto."
            )
            s.para2 = (
                "Full brand support—marketing, events, and influencer networks to accelerate growth."
            )
            if hasattr(s, "image_url") and s.image_url:
                s.image_url = media_path(ppt(21, 1), "offices", "ppt_office")
                s.save()
            else:
                s.save()

        self.stdout.write(self.style.SUCCESS("  Offices (partial)"))

    def _seed_contact(self):
        contact_banner = media_path(MALL_EXTERIOR_HERO, "contact", "exterior_dusk_hero")
        contact_fields = {
            "season_text": "Magneto The Mall",
            "languages_text": "www.magnetothemall.com",
            "eyebrow": "Contact",
            "title": 'Scale your brand with <em class="contact-hero-accent">the best</em>',
            "lead": (
                "Magneto is not just a retail space—it's a growth partner on G.E. Road, Raipur. "
                "Tell us how we can support your brand, event, or visit."
            ),
            "btn1_text": "Send a message",
            "btn1_link": "#contact-form",
            "btn2_text": "Reach us",
            "btn2_link": "#contact-reach",
            "banner_image_url": contact_banner,
            "show_banner_content": True,
        }
        hero = ContactHero.objects.first()
        if hero:
            for key, value in contact_fields.items():
                setattr(hero, key, value)
            hero.save()
        else:
            ContactHero.objects.create(**contact_fields)

        reach = ContactReachInfo.objects.first()
        if reach:
            reach.address = (
                "NH 53, Great Eastern Rd, beside Signature Homes 2, Jivan Vihar, "
                "Labhandih, Raipur, Chhattisgarh 492001"
            )
            reach.phone = "07712259301"
            reach.email = "info@magnetothemall.com"
            reach.map_iframe_src = (
                "https://maps.google.com/maps?q=21.2408168,81.6842606&hl=en&z=17&output=embed"
            )
            reach.connect_title = "Message, details, and directions—in one view"
            reach.connect_lead = (
                "Share your request on the left; keep our Raipur address and phone alongside for a seamless handoff."
            )
            reach.save()

        ContactMarqueeItem.objects.all().delete()
        for order, text in enumerate(
            [
                "G.E. Road · Raipur",
                "www.magnetothemall.com",
                "Leasing & partnerships",
                "Events & activations",
            ],
            1,
        ):
            ContactMarqueeItem.objects.create(text=text, order=order)

        ContactStat.objects.all().delete()
        for value, label, order in [
            ("G.E. Road", "Premium location", 1),
            ("250K+", "Social followers", 2),
            ("100th", "Lifestyle store", 3),
        ]:
            ContactStat.objects.create(
                value=value,
                label=label,
                icon_svg='<path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m6-6H6" />',
                order=order,
            )

        ContactDepartment.objects.all().delete()
        depts = [
            ("Leasing", "Leasing & retail partnerships", "G.E. Road visibility and footfall for your brand.", ppt(21, 2), "mailto:leasing@magnetomall.in", 1),
            ("Growth", "Full brand support", "Marketing, events, and influencer networks to grow fast.", ppt(21, 3), "mailto:partners@magnetomall.in", 2),
            ("Events", "Events & activations", "Seasonal festivals, décor, and brand meet-ups.", ppt(16, 4), "mailto:events@magnetomall.in", 3),
            ("Guest", "Guest services", "Visit Magneto—Raipur's best shopping destination.", ppt(20, 1), "mailto:concierge@magnetomall.in", 4),
        ]
        for kicker, title, desc, img, link, order in depts:
            ContactDepartment.objects.create(
                kicker=kicker,
                title=title,
                description=desc,
                image_url=media_path(img, "contact_departments", f"ppt_dept_{order}"),
                alt_text=title,
                cta_text="Get in touch",
                cta_link=link,
                order=order,
            )

        cta = ContactBottomCta.objects.first()
        if cta:
            cta.title = "Scale your brand with the best"
            cta.text = (
                "Be part of the most vibrant, aspirational retail community in Central India "
                "and unlock your brand's true potential."
            )
            cta.btn_link = "mailto:partners@magnetomall.in"
            cta.save()

        self.stdout.write(self.style.SUCCESS("  Contact"))


def run(stdout, style, extract_images=False):
    cmd = Command()
    cmd.stdout = stdout
    cmd.style = style
    cmd.handle(extract_images=extract_images)
