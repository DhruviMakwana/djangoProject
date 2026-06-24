"""
Local CMS content from Avinash Magneto Mall presentation (PPT).

Images: Frontend/public/images/ppt/ (run scripts/extract_ppt_assets.py first)

Used for About, PR & Media, and Offers — not on production API or overridden locally.
"""
import os

from django.conf import settings

from magneto_app.models import (
    AboutHero,
    AboutHighlightCard,
    AboutHighlightSection,
    AboutMetric,
    AboutOverviewFootnote,
    AboutSplitSection,
    OfferCard,
    OffersHero,
    PrMediaHero,
    PrMediaItem,
)
from magneto_app.seed_utils import get_or_create_file


def _ppt_public_dir():
    return os.path.abspath(
        os.path.join(settings.BASE_DIR, "..", "Frontend", "public", "images", "ppt")
    )


def ppt(slide, idx, category, name):
    """Resolve a PPT slide image into media/uploads/{category}/."""
    ppt_dir = _ppt_public_dir()
    for ext in (".jpg", ".png", ".jpeg"):
        filename = f"slide{slide:02d}_{idx}{ext}"
        if os.path.isfile(os.path.join(ppt_dir, filename)):
            return get_or_create_file(f"/images/ppt/{filename}", category, name)
    return get_or_create_file(f"/images/ppt/slide{slide:02d}_{idx}.jpg", category, name)


def _save_singleton(Model, fields):
    obj = Model.objects.first()
    if obj:
        for key, value in fields.items():
            setattr(obj, key, value)
        obj.save()
        return obj
    return Model.objects.create(**fields)


# —— About (overview metrics after banner; 29+ excellence at page end) ——

LOCAL_ABOUT_OVERVIEW_METRICS = [
    ("1M+", "Sq. Ft. Retail & Entertainment"),
    ("3-4 Lakh+", "Monthly High Bucket Shoppers"),
    ("G+6 Floors", "Reserved for Mall"),
]

LOCAL_ABOUT_EXCELLENCE_METRICS = [
    ("29+", "Years of excellence"),
    ("60+", "Landmark projects"),
    ("2Cr+", "Sq. ft. developed"),
    ("250K+", "Digital community"),
]

LOCAL_ABOUT_SPLITS = [
    {
        "kicker": "Avinash Group",
        "title": "The most trusted real estate brand in Central India",
        "para1": (
            "Founded in 1996, our journey is built on a foundation of trust, transparency, "
            "quality, and timely delivery."
        ),
        "para2": (
            "Vision: Redefining the skyline of Central India by building communities, "
            "not just structures."
        ),
        "image": (6, 1),
        "is_reverse": False,
    },
    {
        "kicker": "Pride of Raipur",
        "title": "A landmark, thoughtfully redefined",
        "para1": (
            "An architectural expression of elegance and intent, symbolising the next chapter "
            "of premium retail and lifestyle."
        ),
        "para2": "Avinash Magneto The Mall — where Raipur shops, dines, and celebrates.",
        "image": (4, 3),
        "is_reverse": True,
    },
]

LOCAL_ABOUT_HIGHLIGHTS = [
    {
        "key": "landmark",
        "order": 1,
        "heading": "Landmark Achievement",
        "intro": (
            "Lifestyle's 100th store launch at Magneto is a defining testament to the mall's "
            "stature as a premier retail address in India. From fast fashion to slow, handcrafted "
            "textiles — Magneto speaks to every style sensibility under one roof."
        ),
        "cards": [
            {
                "subheading": "Milestone",
                "heading": "Lifestyle 100th store",
                "content": "A defining testament to Magneto's stature as a premier retail address in India.",
                "order": 1,
            },
            {
                "subheading": "Curated",
                "heading": "Diversity",
                "content": (
                    "From fast fashion to slow, handcrafted textiles — every style sensibility "
                    "under one roof."
                ),
                "order": 2,
            },
            {
                "subheading": "Awards",
                "heading": "Best Mall — Central India",
                "content": (
                    "Recognized for unparalleled retail standards and visitor experience "
                    "across the region."
                ),
                "order": 3,
            },
            {
                "subheading": "Community",
                "heading": "Impact recognition",
                "content": (
                    "Honoured for retail excellence and meaningful community engagement "
                    "in Raipur."
                ),
                "order": 4,
            },
        ],
    },
    {
        "key": "growth",
        "order": 2,
        "heading": "Driving Growth",
        "intro": (
            "At Magneto, we don't just host brands — we build their stories through powerful "
            "marketing, high-energy events, and a dynamic creator ecosystem that drives measurable "
            "impact. From seasonal festivals to immersive atrium décor that transforms every month, "
            "every experience is designed to keep audiences engaged and coming back."
        ),
        "cards": [
            {
                "heading": "Influencer ecosystem",
                "content": (
                    "Robust collaboration with Central India's top lifestyle and fashion "
                    "influencers to drive footfall and digital visibility."
                ),
                "order": 1,
            },
            {
                "heading": "Heavy digital presence",
                "content": (
                    "Data-driven social media marketing with a massive local following "
                    "and consistent campaign reach."
                ),
                "order": 2,
            },
            {
                "heading": "Monthly calendar",
                "content": (
                    "High-octane seasonal festivals and thematic atrium décor that transforms "
                    "the mall's personality every month."
                ),
                "order": 3,
            },
        ],
    },
]


def seed_local_about():
    _save_singleton(
        AboutHero,
        {
            "eyebrow": "Pride of Raipur",
            "pill": "Avinash Magneto The Mall",
            "title": "A landmark, thoughtfully <span>redefined</span>",
            "lead": (
                "An architectural expression of elegance and intent, symbolising the next "
                "chapter of premium retail and lifestyle in Central India."
            ),
            "btn1_text": "Explore the mall",
            "btn1_link": "/store",
            "btn2_text": "Contact us",
            "btn2_link": "/contact",
            "banner_image_url": ppt(6, 1, "about", "hero_banner"),
            "show_banner_content": True,
        },
    )

    AboutMetric.objects.all().delete()
    for order, (value, label) in enumerate(LOCAL_ABOUT_OVERVIEW_METRICS, 1):
        AboutMetric.objects.create(
            value=value,
            label=label,
            section="mall_overview",
            order=order,
        )
    for order, (value, label) in enumerate(LOCAL_ABOUT_EXCELLENCE_METRICS, 1):
        AboutMetric.objects.create(
            value=value,
            label=label,
            section="excellence",
            order=order,
        )

    _save_singleton(
        AboutOverviewFootnote,
        {
            "text": (
                "Avinash Magneto The Mall on G.E. Road — Raipur's premier retail and lifestyle "
                "destination."
            ),
        },
    )

    AboutSplitSection.objects.all().delete()
    for idx, row in enumerate(LOCAL_ABOUT_SPLITS):
        slide, img_idx = row["image"]
        AboutSplitSection.objects.create(
            kicker=row["kicker"],
            title=row["title"],
            para1=row["para1"],
            para2=row["para2"],
            image_url=ppt(slide, img_idx, "about", f"split_{idx}"),
            is_reverse=row["is_reverse"],
            order=idx + 1,
        )

    AboutHighlightCard.objects.all().delete()
    AboutHighlightSection.objects.all().delete()
    for section_data in LOCAL_ABOUT_HIGHLIGHTS:
        AboutHighlightSection.objects.create(
            key=section_data["key"],
            heading=section_data["heading"],
            intro=section_data["intro"],
            image_url=None,
            order=section_data["order"],
        )
        for card in section_data["cards"]:
            AboutHighlightCard.objects.create(
                section=section_data["key"],
                heading=card.get("heading", ""),
                subheading=card.get("subheading", ""),
                content=card.get("content", ""),
                order=card["order"],
            )


# —— PR & Media (PPT slides 12–15, 13) ——

LOCAL_PR_MEDIA_ITEMS = [
    {
        "title": "Celebrity's Favorite",
        "caption": "When celebrities visit Chhattisgarh, Magneto is where they choose to be seen.",
        "category": "press",
        "image": (13, 1),
        "published_label": "Press highlight",
        "is_featured": True,
        "order": 1,
    },
    {
        "title": "Influencer network",
        "caption": "250K+ followers · 80K avg. reach per post · 150K avg. views per reel.",
        "category": "social",
        "image": (14, 1),
        "published_label": "Digital reach",
        "is_featured": True,
        "order": 2,
    },
    {
        "title": "Community & collaborations",
        "caption": "Partnerships and on-ground activations that keep Magneto at the heart of Raipur.",
        "category": "campaign",
        "image": (14, 1),
        "published_label": "Community",
        "is_featured": False,
        "order": 3,
    },
    {
        "title": "Atrium décor & seasonal themes",
        "caption": "Immersive décor and collaborations that transform the mall every month.",
        "category": "campaign",
        "image": (15, 1),
        "published_label": "Décor",
        "is_featured": False,
        "order": 4,
    },
    {
        "title": "Heavy digital presence",
        "caption": "Data-driven social media marketing with a massive local following.",
        "category": "social",
        "image": (9, 1),
        "published_label": "Social",
        "is_featured": False,
        "order": 5,
    },
    {
        "title": "Lifestyle — 100th store launch",
        "caption": (
            "Lifestyle's milestone opening at Magneto — a premier retail address "
            "celebrating curated diversity under one roof."
        ),
        "category": "new_launch",
        "image": (4, 3),
        "published_label": "New launch",
        "is_featured": False,
        "order": 6,
    },
]


def seed_local_pr_media():
    _save_singleton(
        PrMediaHero,
        {
            "eyebrow": "PR & Media",
            "title": "Influencer network & <span>digital reach</span>",
            "lead": (
                "From celebrity appearances to influencer collaborations and community campaigns — "
                "see how Magneto stays in the spotlight across Central India."
            ),
            "banner_image_url": ppt(6, 1, "pr_media", "hero_banner"),
            "show_banner_content": True,
            "gallery_kicker": "Media gallery",
            "gallery_title": "Press, campaigns & collaborations",
            "gallery_lead": (
                "Coverage, social campaigns, and on-ground moments from Avinash Magneto The Mall."
            ),
            "spotlight_kicker": "Featured",
            "spotlight_title": "Celebrity & digital highlights",
        },
    )

    PrMediaItem.objects.all().delete()
    for row in LOCAL_PR_MEDIA_ITEMS:
        slide, img_idx = row["image"]
        PrMediaItem.objects.create(
            title=row["title"],
            caption=row["caption"],
            category=row["category"],
            image_url=ppt(slide, img_idx, "pr_media", f"item_{row['order']}"),
            external_link="",
            published_label=row["published_label"],
            is_featured=row["is_featured"],
            order=row["order"],
        )


# —— Offers (mall promotions — real photos from PPT) ——

LOCAL_OFFERS_CARDS_PPT = [
    (
        "Weekend Shopping Fest",
        "Flat deals and brand surprises across fashion, lifestyle, and dining every Saturday & Sunday.",
        (4, 3),
    ),
    (
        "Dining Delights",
        "Special combos and festive menus at food court favourites — perfect for family outings.",
        (9, 1),
    ),
    (
        "Festive Atrium Celebrations",
        "Seasonal décor, live music, and themed weekends in the Magneto atrium.",
        (15, 1),
    ),
]


def seed_local_offers():
    _save_singleton(
        OffersHero,
        {
            "eyebrow": "Avinash Magneto The Mall",
            "title": "Offers & <span>promotions</span>",
            "lead": (
                "Shopping deals, dining specials, and seasonal celebrations at Raipur's "
                "premier retail destination on G.E. Road."
            ),
            "banner_image_url": ppt(6, 1, "offers", "hero_banner"),
            "show_banner_content": True,
        },
    )

    OfferCard.objects.all().delete()
    for order, (title, description, image) in enumerate(LOCAL_OFFERS_CARDS_PPT, 1):
        slide, img_idx = image
        OfferCard.objects.create(
            title=title,
            description=description,
            image_url=ppt(slide, img_idx, "offers", f"card_{order}"),
            order=order,
        )
