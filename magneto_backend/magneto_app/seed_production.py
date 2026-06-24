"""
Import CMS content from the live Avinash Magneto Mall site (public APIs).

Default source: https://mall.adyantsofttech.com/api/

Local-only sections (PPT presentation): About, PR & Media, Offers.
Also: Brand & collaboration (not on production API).
"""
import json
import os
import re
import urllib.error
import urllib.request

from django.utils.dateparse import parse_datetime

from magneto_app.models import (
    ClubroomBrandCollabCard,
    ClubroomBrandCollabHeader,
    ClubroomCta,
    ClubroomFeaturedHeader,
    ClubroomFeaturedNight,
    ClubroomHero,
    ClubroomMarqueeItem,
    ContactBottomCta,
    ContactHero,
    ContactMarqueeItem,
    ContactReachInfo,
    ContactStat,
    DiningSection,
    DiningSpot,
    EventHero,
    EventHighlight,
    ExtraordinaryExperience,
    ExtraordinarySection,
    FeaturedEvent,
    FoodZoneHero,
    FoodZoneRestaurant,
    FunGamesBanner,
    FunGamesCta,
    FunGamesFeature,
    FunGamesHero,
    FunGamesPass,
    FunGamesStat,
    FunGamesStory,
    HeroSectionHome,
    HomeEventsSection,
    IconicBoutiqueBrand,
    IconicBoutiqueSection,
    MallMapStore,
    Movie,
    MovieCategorySection,
    MovieCta,
    MovieExperience,
    MovieHero,
    NewsletterMarqueeItem,
    NewsletterSection,
    OfficesCta,
    OfficesHero,
    OfficesOperationsHeader,
    OfficesService,
    OfficesSplitSection,
    OfficesStat,
    PrivacyPolicy,
    ServiceHero,
    ServiceItem,
    StoreBrand,
    StoreHero,
    UpcomingEvent,
    VideoShowcaseSection,
)
from magneto_app.seed_utils import get_or_create_file
from magneto_app.seed_local_ppt import (
    seed_local_about,
    seed_local_offers,
    seed_local_pr_media,
)

DEFAULT_ORIGIN = "https://mall.adyantsofttech.com"

STORE_LOGOS_MANIFEST = os.path.join(
    os.path.dirname(__file__), "..", "data", "store_logos.json"
)

# Not on production API — Brand & collaboration only.
LOCAL_BRAND_COLLAB_HEADER = {
    "kicker": "Partnerships",
    "title": "Brand & collaboration",
    "lead": (
        "Partner with Magneto to showcase products, launch campaigns, "
        "and reach Raipur's most engaged mall audience."
    ),
}

LOCAL_BRAND_COLLAB_CARDS = [
    (
        "Mercedes-Benz",
        (
            "Promote your cars here — showcase new models, host test-drive weekends, "
            "and run premium brand activations in Magneto's high-footfall atrium."
        ),
        "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=85",
    ),
]


def fetch_json(path, origin=DEFAULT_ORIGIN):
    base = origin.rstrip("/")
    url = f"{base}/api/{path.strip('/')}/"
    req = urllib.request.Request(url, headers={"User-Agent": "MagnetoSeed/1.0"})
    with urllib.request.urlopen(req, timeout=45) as resp:
        return json.loads(resp.read().decode("utf-8"))


def fetch_json_optional(path, origin=DEFAULT_ORIGIN):
    try:
        return fetch_json(path, origin=origin)
    except urllib.error.HTTPError as exc:
        if exc.code == 404:
            return None
        raise


def media(url, category, name):
    if not url or not isinstance(url, str):
        return None
    return get_or_create_file(url.strip(), category, name)


def _load_store_logos():
    path = os.path.abspath(STORE_LOGOS_MANIFEST)
    if not os.path.isfile(path):
        return {}
    with open(path, encoding="utf-8") as handle:
        return json.load(handle)


def _normalize_logo_key(name):
    return re.sub(r"[^a-z0-9]+", " ", (name or "").strip().lower()).strip()


def _resolve_store_logo_path(name, manifest):
    if not name or not manifest:
        return None
    key = _normalize_logo_key(name)
    for manifest_name, path in manifest.items():
        mk = _normalize_logo_key(manifest_name)
        if mk == key or mk in key or key in mk:
            return path
    return None


def _brand_logo_slug(name, fallback_idx):
    slug = re.sub(r"[^a-zA-Z0-9]+", "_", (name or "").strip().lower()).strip("_")
    return slug[:48] or f"brand_{fallback_idx}"


def resolve_brand_logo_image(name, api_url, idx):
    """Prefer bundled store logo; fall back to production/API image URL."""
    manifest = _load_store_logos()
    local_path = _resolve_store_logo_path(name, manifest)
    slug = _brand_logo_slug(name, idx)
    if local_path:
        file_ref = media(local_path, "store_logos", slug)
        if file_ref:
            return file_ref
    if api_url:
        return media(api_url, "store_logos", slug)
    return None


def _first(Model):
    return Model.objects.first()


def _save_singleton(Model, fields):
    obj = _first(Model)
    if obj:
        for key, value in fields.items():
            setattr(obj, key, value)
        obj.save()
        return obj
    return Model.objects.create(**fields)


def _replace_list(Model, rows, map_row):
    Model.objects.all().delete()
    for idx, row in enumerate(rows or []):
        data = map_row(row, idx)
        if data:
            Model.objects.create(**data)


class ProductionSeeder:
    def __init__(self, stdout, style, origin=DEFAULT_ORIGIN):
        self.stdout = stdout
        self.style = style
        self.origin = origin.rstrip("/")

    def run(self):
        self.stdout.write(self.style.MIGRATE_HEADING(f"Importing from {self.origin}"))
        steps = [
            ("Home", self.seed_home),
            ("Events", self.seed_events),
            ("Services", self.seed_services),
            ("About", self.seed_about),
            ("Office & Space", self.seed_clubroom),
            ("Workspaces", self.seed_offices),
            ("Store", self.seed_store),
            ("Food Zone", self.seed_food_zone),
            ("Fun & Games", self.seed_fun_games),
            ("Movies", self.seed_movies),
            ("Contact", self.seed_contact),
            ("PR & Media", self.seed_pr_media),
            ("Offers", self.seed_local_offers),
            ("Mall Map", self.seed_mall_map),
            ("Privacy", self.seed_privacy),
            ("Brand & collaboration", self.seed_local_brand_collab),
        ]
        for label, fn in steps:
            self.stdout.write(self.style.MIGRATE_LABEL(label))
            try:
                fn()
                self.stdout.write(self.style.SUCCESS(f"  {label} OK"))
            except Exception as exc:
                self.stdout.write(self.style.WARNING(f"  {label} skipped — {exc}"))

    def seed_home(self):
        data = fetch_json("home-page-data", self.origin)
        hero = data.get("hero_section") or {}
        _save_singleton(
            HeroSectionHome,
            {
                "tagline": hero.get("tagline") or "",
                "title": hero.get("title") or "",
                "subtitle": hero.get("subtitle") or "",
                "btn1_text": hero.get("btn1_text") or "",
                "btn1_link": hero.get("btn1_link") or "/store",
                "btn2_text": hero.get("btn2_text") or "",
                "btn2_link": hero.get("btn2_link") or "/food-zone",
                "stat1_number": hero.get("stat1_number") or "",
                "stat1_label": hero.get("stat1_label") or "",
                "stat2_number": hero.get("stat2_number") or "",
                "stat2_label": hero.get("stat2_label") or "",
                "stat3_number": hero.get("stat3_number") or "",
                "stat3_label": hero.get("stat3_label") or "",
                "image1_url": media(hero.get("image1_url"), "hero", "home_slide_1"),
                "image2_url": media(hero.get("image2_url"), "hero", "home_slide_2"),
                "image3_url": media(hero.get("image3_url"), "hero", "home_slide_3"),
                "show_banner_content": bool(hero.get("show_banner_content", True)),
            },
        )

        ib = data.get("iconic_boutiques_section") or {}
        if ib:
            _save_singleton(
                IconicBoutiqueSection,
                {
                    "tag": ib.get("tag") or ib.get("kicker") or "",
                    "title": ib.get("title") or "",
                    "subtitle": ib.get("subtitle") or ib.get("lead") or "",
                },
            )

        _replace_list(
            IconicBoutiqueBrand,
            data.get("iconic_boutique_brands"),
            lambda row, idx: {
                "name": row.get("name") or "",
                "category": row.get("category") or "",
                "description": row.get("description") or row.get("tagline") or "",
                "font_family": row.get("font_family") or "",
                "letter_spacing": row.get("letter_spacing") or "",
                "font_weight": row.get("font_weight") or "",
                "font_style": row.get("font_style") or "",
                "image_url": media(row.get("img_url") or row.get("image_url"), "home", f"brand_{idx}"),
                "order": row.get("order", idx + 1),
            },
        )

        ex = data.get("extraordinary_section") or {}
        if ex:
            _save_singleton(
                ExtraordinarySection,
                {
                    "tag": ex.get("tag") or ex.get("kicker") or "",
                    "title": ex.get("title") or "",
                },
            )

        _replace_list(
            ExtraordinaryExperience,
            data.get("extraordinary_experiences"),
            lambda row, idx: {
                "title": row.get("title") or "",
                "icon": row.get("icon") or "star",
                "description": row.get("description") or "",
                "link_text": row.get("link_text") or "Explore",
                "link_url": row.get("link_url") or "#",
                "image_url": media(row.get("img_url") or row.get("image_url"), "home", f"exp_{idx}"),
                "order": row.get("order", idx + 1),
            },
        )

        vid = data.get("video_showcase_section") or {}
        if vid:
            _save_singleton(
                VideoShowcaseSection,
                {
                    "tag": vid.get("tag") or vid.get("kicker") or "",
                    "title": vid.get("title") or "",
                    "description": vid.get("description") or vid.get("lead") or "",
                    "youtube_embed_url": vid.get("youtube_embed_url") or vid.get("video_url") or "",
                    "pills": vid.get("pills") or "",
                },
            )

        dining = data.get("dining_section") or {}
        if dining:
            _save_singleton(
                DiningSection,
                {
                    "title": dining.get("title") or "",
                    "subtitle": dining.get("subtitle") or dining.get("lead") or "",
                },
            )

        _replace_list(
            DiningSpot,
            data.get("dining_spots"),
            lambda row, idx: {
                "title": row.get("title") or row.get("name") or "",
                "tag": row.get("tag") or row.get("cuisine") or "",
                "description": row.get("description") or "",
                "link": row.get("link") or row.get("link_url") or "#",
                "image_url": media(row.get("img_url") or row.get("image_url"), "home", f"dining_{idx}"),
                "order": row.get("order", idx + 1),
            },
        )

        news = data.get("newsletter_section") or {}
        if news:
            _save_singleton(
                NewsletterSection,
                {
                    "tag": news.get("tag") or news.get("kicker") or "",
                    "title": news.get("title") or "",
                    "description": news.get("description") or news.get("lead") or "",
                },
            )

        _replace_list(
            NewsletterMarqueeItem,
            data.get("newsletter_marquee_items"),
            lambda row, idx: {
                "text": row.get("text") or "",
                "order": row.get("order", idx + 1),
            },
        )

        ev = data.get("events_section") or {}
        if ev:
            _save_singleton(
                HomeEventsSection,
                {
                    "kicker": ev.get("kicker") or "",
                    "title": ev.get("title") or "",
                    "lead": ev.get("lead") or "",
                },
            )

        _replace_list(
            UpcomingEvent,
            data.get("upcoming_events"),
            lambda row, idx: {
                "title": row.get("title") or "",
                "description": row.get("description") or "",
                "tag": row.get("tag") or "",
                "event_date": row.get("event_date") or None,
                "image_url": media(row.get("img_url") or row.get("image_url"), "events", f"home_upcoming_{idx}"),
                "order": row.get("order", idx + 1),
            },
        )

    def seed_events(self):
        data = fetch_json("events-page-data", self.origin)
        hero = data.get("hero") or {}
        _save_singleton(
            EventHero,
            {
                "season": hero.get("season") or "",
                "live_text": hero.get("live_text") or "",
                "eyebrow": hero.get("eyebrow") or "",
                "title": hero.get("title") or "",
                "lead": hero.get("lead") or "",
                "banner_image_url": media(hero.get("banner_image_url"), "events", "events_banner"),
                "show_banner_content": bool(hero.get("show_banner_content", False)),
            },
        )
        _replace_list(
            EventHighlight,
            data.get("highlights"),
            lambda row, idx: {
                "eyebrow": row.get("eyebrow") or "",
                "title": row.get("title") or "",
                "subtitle": row.get("subtitle") or row.get("description") or "",
                "cta": row.get("cta") or "Learn more",
                "href": row.get("href") or "/events",
                "image_url": media(row.get("img_url") or row.get("image_url"), "events", f"highlight_{idx}"),
                "order": row.get("order", idx + 1),
            },
        )
        _replace_list(
            FeaturedEvent,
            data.get("featured"),
            lambda row, idx: {
                "title": row.get("title") or "",
                "description": row.get("description") or "",
                "tag": row.get("tag") or "",
                "time": row.get("time") or "",
                "event_date": row.get("event_date") or None,
                "image_url": media(row.get("img_url") or row.get("image_url"), "events", f"featured_{idx}"),
                "order": row.get("order", idx + 1),
            },
        )
        _replace_list(
            UpcomingEvent,
            data.get("upcoming"),
            lambda row, idx: {
                "title": row.get("title") or "",
                "description": row.get("description") or "",
                "tag": row.get("tag") or "",
                "event_date": row.get("event_date") or None,
                "image_url": media(row.get("img_url") or row.get("image_url"), "events", f"upcoming_{idx}"),
                "order": row.get("order", idx + 1),
            },
        )

    def seed_services(self):
        data = fetch_json("services-page-data", self.origin)
        hero = data.get("hero") or {}
        _save_singleton(
            ServiceHero,
            {
                "tag": hero.get("tag") or hero.get("eyebrow") or "",
                "title": hero.get("title") or "",
                "description": hero.get("description") or hero.get("lead") or "",
                "banner_image_url": media(hero.get("banner_image_url"), "services", "services_banner"),
                "show_banner_content": bool(hero.get("show_banner_content", False)),
            },
        )
        _replace_list(
            ServiceItem,
            data.get("services"),
            lambda row, idx: {
                "title": row.get("title") or "",
                "description": row.get("description") or "",
                "icon": media(row.get("icon"), "services", f"service_icon_{idx}"),
                "is_active": bool(row.get("is_active", True)),
                "order": row.get("order", idx + 1),
            },
        )

    def seed_about(self):
        seed_local_about()

    def seed_clubroom(self):
        data = fetch_json("clubroom-page-data", self.origin)
        hero = data.get("hero") or {}
        _save_singleton(
            ClubroomHero,
            {
                "pill1": hero.get("pill1") or "",
                "pill2": hero.get("pill2") or "",
                "title_prefix": hero.get("title_prefix") or "",
                "title_glow": hero.get("title_glow") or "",
                "lead": hero.get("lead") or "",
                "btn1_text": hero.get("btn1_text") or "",
                "btn1_link": hero.get("btn1_link") or "/contact",
                "btn2_text": hero.get("btn2_text") or "",
                "btn2_link": hero.get("btn2_link") or "#club-featured",
                "banner_image_url": media(hero.get("banner_image_url"), "clubroom", "clubroom_banner"),
                "show_banner_content": bool(hero.get("show_banner_content", True)),
            },
        )
        _replace_list(
            ClubroomMarqueeItem,
            data.get("marquee_items"),
            lambda row, idx: {"text": row.get("text") or "", "order": row.get("order", idx + 1)},
        )
        header = data.get("featured_header") or {}
        if header:
            _save_singleton(
                ClubroomFeaturedHeader,
                {
                    "kicker": header.get("kicker") or "",
                    "title": header.get("title") or "",
                    "lead": header.get("lead") or "",
                },
            )
        _replace_list(
            ClubroomFeaturedNight,
            data.get("featured_nights"),
            lambda row, idx: {
                "title": row.get("title") or "",
                "tag": row.get("tag") or "",
                "description": row.get("description") or "",
                "image_url": media(row.get("img_url") or row.get("image_url"), "clubroom", f"featured_{idx}"),
                "order": row.get("order", idx + 1),
            },
        )
        cta = data.get("cta") or {}
        if cta:
            _save_singleton(
                ClubroomCta,
                {
                    "title": cta.get("title") or "",
                    "text": cta.get("text") or "",
                    "btn_text": cta.get("btn_text") or "",
                    "btn_link": cta.get("btn_link") or "/contact",
                },
            )

    def seed_offices(self):
        data = fetch_json("offices-page-data", self.origin)
        hero = data.get("hero") or {}
        _save_singleton(
            OfficesHero,
            {
                "kicker": hero.get("kicker") or "",
                "title": hero.get("title") or "",
                "lead": hero.get("lead") or "",
                "btn1_text": hero.get("btn1_text") or "",
                "btn1_link": hero.get("btn1_link") or "/contact",
                "btn2_text": hero.get("btn2_text") or "",
                "btn2_link": hero.get("btn2_link") or "#offices-spec",
                "banner_image_url": media(hero.get("banner_image_url"), "offices", "offices_banner"),
                "show_banner_content": bool(hero.get("show_banner_content", False)),
            },
        )
        _replace_list(
            OfficesStat,
            data.get("stats"),
            lambda row, idx: {
                "value": row.get("value") or "",
                "label": row.get("label") or "",
                "order": row.get("order", idx + 1),
            },
        )
        _replace_list(
            OfficesSplitSection,
            data.get("splits"),
            lambda row, idx: {
                "kicker": row.get("kicker") or "",
                "title": row.get("title") or "",
                "para1": row.get("para1") or "",
                "para2": row.get("para2") or "",
                "image_url": media(row.get("img_url") or row.get("image_url"), "offices", f"split_{idx}"),
                "is_reverse": bool(row.get("is_reverse")),
                "order": row.get("order", idx + 1),
            },
        )
        header = data.get("operations_header") or {}
        if header:
            _save_singleton(
                OfficesOperationsHeader,
                {
                    "kicker": header.get("kicker") or "",
                    "title": header.get("title") or "",
                    "lead": header.get("lead") or "",
                },
            )
        _replace_list(
            OfficesService,
            data.get("services"),
            lambda row, idx: {
                "title": row.get("title") or "",
                "text": row.get("text") or row.get("description") or "",
                "order": row.get("order", idx + 1),
            },
        )
        cta = data.get("cta") or {}
        if cta:
            _save_singleton(
                OfficesCta,
                {
                    "title": cta.get("title") or "",
                    "text": cta.get("text") or "",
                    "btn_text": cta.get("btn_text") or "",
                    "btn_link": cta.get("btn_link") or "/contact",
                },
            )

    def seed_store(self):
        data = fetch_json("store-page-data", self.origin)
        hero = data.get("hero") or {}
        _save_singleton(
            StoreHero,
            {
                "tagline": hero.get("tagline") or "",
                "title": hero.get("title") or "",
                "description": hero.get("description") or "",
                "stat1_num": hero.get("stat1_num") or "",
                "stat1_label": hero.get("stat1_label") or "",
                "stat2_num": hero.get("stat2_num") or "",
                "stat2_label": hero.get("stat2_label") or "",
                "stat3_num": hero.get("stat3_num") or "",
                "stat3_label": hero.get("stat3_label") or "",
                "banner_image_url": media(hero.get("banner_image_url"), "store", "store_banner"),
                "show_banner_content": bool(hero.get("show_banner_content", False)),
            },
        )
        def map_brand(row, idx):
            name = row.get("name") or ""
            api_image = row.get("img_url") or row.get("image_url")
            return {
                "name": name,
                "tagline": row.get("tagline") or "",
                "category": row.get("category") or "",
                "floor": row.get("floor") or "",
                "image_url": resolve_brand_logo_image(name, api_image, idx),
                "size": row.get("size") or "normal",
                "is_featured_slide": bool(row.get("is_featured_slide")),
                "slide_description": row.get("slide_description") or "",
                "slide_category": row.get("slide_category") or "",
                "order": row.get("order", idx + 1),
            }

        _replace_list(StoreBrand, data.get("brands"), map_brand)

    def seed_food_zone(self):
        data = fetch_json("food-zone-page-data", self.origin)
        hero = data.get("hero") or {}
        _save_singleton(
            FoodZoneHero,
            {
                "tagline": hero.get("tagline") or "",
                "title": hero.get("title") or "",
                "description": hero.get("description") or "",
                "image_url": media(hero.get("image_url"), "food", "food_hero"),
                "banner_image_url": media(hero.get("banner_image_url"), "food", "food_banner"),
                "stat1_num": hero.get("stat1_num") or "",
                "stat1_label": hero.get("stat1_label") or "",
                "stat2_num": hero.get("stat2_num") or "",
                "stat2_label": hero.get("stat2_label") or "",
                "stat3_num": hero.get("stat3_num") or "",
                "stat3_label": hero.get("stat3_label") or "",
                "show_banner_content": bool(hero.get("show_banner_content", False)),
            },
        )
        _replace_list(
            FoodZoneRestaurant,
            data.get("restaurants"),
            lambda row, idx: {
                "name": row.get("name") or "",
                "cuisine": row.get("cuisine") or "",
                "category": row.get("category") or "Dine-In",
                "floor": row.get("floor") or "",
                "place": row.get("place") or "",
                "open_time": row.get("open_time") or "",
                "is_open": bool(row.get("is_open", True)),
                "image_url": media(row.get("img_url") or row.get("image_url"), "food", f"rest_{idx}"),
                "order": row.get("order", idx + 1),
            },
        )

    def seed_fun_games(self):
        data = fetch_json("fun-games-page-data", self.origin)
        hero = data.get("hero") or {}
        _save_singleton(
            FunGamesHero,
            {
                "kicker": hero.get("kicker") or hero.get("eyebrow") or "",
                "title": hero.get("title") or "",
                "lead": hero.get("lead") or "",
                "btn1_text": hero.get("btn1_text") or "",
                "btn1_link": hero.get("btn1_link") or "/contact",
                "btn2_text": hero.get("btn2_text") or "",
                "btn2_link": hero.get("btn2_link") or "#fun-experiences",
                "banner_image_url": media(hero.get("banner_image_url"), "fun", "fun_banner"),
                "show_banner_content": bool(hero.get("show_banner_content", False)),
            },
        )
        _replace_list(
            FunGamesStat,
            data.get("stats"),
            lambda row, idx: {
                "value": row.get("value") or "",
                "label": row.get("label") or "",
                "order": row.get("order", idx + 1),
            },
        )
        banner = data.get("banner") or {}
        if banner:
            _save_singleton(
                FunGamesBanner,
                {
                    "kicker": banner.get("kicker") or "",
                    "title": banner.get("title") or "",
                    "description": banner.get("description") or banner.get("text") or "",
                    "image_url": media(banner.get("img_url") or banner.get("image_url"), "fun", "fun_strip"),
                },
            )
        _replace_list(
            FunGamesFeature,
            data.get("features"),
            lambda row, idx: {
                "title": row.get("title") or "",
                "tag": row.get("tag") or "",
                "text": row.get("text") or row.get("description") or "",
                "image_url": media(row.get("img_url") or row.get("image_url"), "fun", f"feature_{idx}"),
                "order": row.get("order", idx + 1),
            },
        )
        story = data.get("story") or {}
        if story:
            _save_singleton(
                FunGamesStory,
                {
                    "kicker": story.get("kicker") or "",
                    "title": story.get("title") or "",
                    "text1": story.get("text1") or story.get("para1") or "",
                    "text2": story.get("text2") or story.get("para2") or "",
                    "image_url": media(story.get("img_url") or story.get("image_url"), "fun", "fun_story"),
                },
            )
        _replace_list(
            FunGamesPass,
            data.get("passes"),
            lambda row, idx: {
                "tag": row.get("tag") or "",
                "title": row.get("title") or "",
                "text": row.get("text") or row.get("description") or "",
                "order": row.get("order", idx + 1),
            },
        )
        cta = data.get("cta") or {}
        if cta:
            _save_singleton(
                FunGamesCta,
                {
                    "title": cta.get("title") or "",
                    "text": cta.get("text") or "",
                    "btn_text": cta.get("btn_text") or "",
                    "btn_link": cta.get("btn_link") or "/contact",
                },
            )

    def seed_movies(self):
        data = fetch_json("movies-page-data", self.origin)
        hero = data.get("hero") or {}
        formats = hero.get("formats_list") or []
        _save_singleton(
            MovieHero,
            {
                "eyebrow": hero.get("eyebrow") or "",
                "title": hero.get("title") or "",
                "lead": hero.get("lead") or "",
                "formats": ",".join(formats) if isinstance(formats, list) else (hero.get("formats") or ""),
                "banner_image_url": media(hero.get("banner_image_url"), "movies", "movies_banner"),
                "show_banner_content": bool(hero.get("show_banner_content", False)),
            },
        )
        _replace_list(
            MovieExperience,
            data.get("experiences"),
            lambda row, idx: {
                "title": row.get("title") or "",
                "text": row.get("text") or row.get("description") or "",
                "icon_svg": row.get("icon_svg") or "",
                "order": row.get("order", idx + 1),
            },
        )
        _replace_list(
            Movie,
            data.get("movies"),
            lambda row, idx: {
                "title": row.get("title") or "",
                "genre": row.get("genre") or "",
                "duration": row.get("duration") or "",
                "rating": row.get("rating") or "",
                "times": ",".join(row.get("times_list") or []) if row.get("times_list") else (row.get("times") or ""),
                "synopsis": row.get("synopsis") or row.get("description") or "",
                "category": row.get("category") or "family",
                "poster_url": media(row.get("poster") or row.get("poster_url"), "movies", f"movie_{idx}"),
                "is_spotlight": bool(row.get("is_spotlight")),
                "order": row.get("order", idx + 1),
            },
        )
        sections = data.get("category_sections") or []
        if sections:
            row = sections[0]
            _save_singleton(
                MovieCategorySection,
                {
                    "slug": row.get("slug") or row.get("category") or "family",
                    "eyebrow": row.get("eyebrow") or row.get("kicker") or "",
                    "title": row.get("title") or "",
                    "lead": row.get("lead") or row.get("description") or "",
                    "use_band": bool(row.get("use_band")),
                    "order": row.get("order", 1),
                },
            )
        cta = data.get("cta") or {}
        if cta:
            _save_singleton(
                MovieCta,
                {
                    "title": cta.get("title") or "",
                    "text": cta.get("text") or "",
                    "btn_text": cta.get("btn_text") or "",
                    "btn_link": cta.get("btn_link") or "/contact",
                },
            )

    def seed_contact(self):
        data = fetch_json("contact-page-data", self.origin)
        hero = data.get("hero") or {}
        _save_singleton(
            ContactHero,
            {
                "season_text": hero.get("season_text") or "",
                "languages_text": hero.get("languages_text") or "",
                "eyebrow": hero.get("eyebrow") or "",
                "title": hero.get("title") or "",
                "lead": hero.get("lead") or "",
                "btn1_text": hero.get("btn1_text") or "",
                "btn1_link": hero.get("btn1_link") or "#contact-form",
                "btn2_text": hero.get("btn2_text") or "",
                "btn2_link": hero.get("btn2_link") or "#contact-map",
                "banner_image_url": media(hero.get("banner_image_url"), "contact", "contact_banner"),
                "show_banner_content": bool(hero.get("show_banner_content", True)),
            },
        )
        _replace_list(
            ContactMarqueeItem,
            data.get("marquee"),
            lambda row, idx: {"text": row.get("text") or "", "order": row.get("order", idx + 1)},
        )
        _replace_list(
            ContactStat,
            data.get("stats"),
            lambda row, idx: {
                "value": row.get("value") or "",
                "label": row.get("label") or "",
                "icon_svg": row.get("icon_svg") or "",
                "order": row.get("order", idx + 1),
            },
        )
        reach = data.get("reach_info") or {}
        if reach:
            _save_singleton(
                ContactReachInfo,
                {
                    "connect_kicker": reach.get("connect_kicker") or "",
                    "connect_title": reach.get("connect_title") or "",
                    "connect_lead": reach.get("connect_lead") or "",
                    "form_kicker": reach.get("form_kicker") or "",
                    "form_title": reach.get("form_title") or "",
                    "form_subtitle": reach.get("form_subtitle") or "",
                    "reach_kicker": reach.get("reach_kicker") or "",
                    "reach_title": reach.get("reach_title") or "",
                    "address": reach.get("address") or "",
                    "phone": reach.get("phone") or "",
                    "email": reach.get("email") or "",
                    "map_iframe_src": reach.get("map_iframe_src") or reach.get("map_embed_url") or reach.get("google_maps_embed") or "",
                },
            )
        cta = data.get("bottom_cta") or {}
        if cta:
            _save_singleton(
                ContactBottomCta,
                {
                    "title": cta.get("title") or "",
                    "text": cta.get("text") or "",
                    "btn_text": cta.get("btn_text") or "",
                    "btn_link": cta.get("btn_link") or "/contact",
                },
            )

    def seed_pr_media(self):
        seed_local_pr_media()

    def seed_local_offers(self):
        seed_local_offers()

    def seed_local_brand_collab(self):
        """Brand & collaboration — local defaults (production API not deployed yet)."""
        _save_singleton(ClubroomBrandCollabHeader, LOCAL_BRAND_COLLAB_HEADER)
        ClubroomBrandCollabCard.objects.all().delete()
        for order, (title, description, image) in enumerate(LOCAL_BRAND_COLLAB_CARDS, 1):
            ClubroomBrandCollabCard.objects.create(
                title=title,
                description=description,
                image_url=media(image, "clubroom", f"brand_{order}"),
                order=order,
            )

    def seed_mall_map(self):
        data = fetch_json("mall-map-data", self.origin)
        _replace_list(
            MallMapStore,
            data.get("stores"),
            lambda row, idx: {
                "id_code": row.get("id_code") or row.get("id") or f"store_{idx}",
                "name": row.get("name") or "",
                "category": row.get("category") or "",
                "floor_id": row.get("floor_id") or "ground",
                "zone": row.get("zone") or "",
                "block_index": row.get("block_index") or 0,
                "icon": row.get("icon") or "",
                "description": row.get("description") or "",
                "popular": bool(row.get("popular")),
                "order": row.get("order", idx + 1),
            },
        )

    def seed_privacy(self):
        data = fetch_json("privacy-policy", self.origin)
        if not data:
            return
        updated = data.get("updated_at")
        _save_singleton(
            PrivacyPolicy,
            {
                "title": data.get("title") or "Privacy Policy",
                "description": data.get("description") or "",
            },
        )
        if updated:
            obj = _first(PrivacyPolicy)
            parsed = parse_datetime(updated)
            if obj and parsed:
                PrivacyPolicy.objects.filter(pk=obj.pk).update(updated_at=parsed)


def run_production_seed(stdout, style, origin=DEFAULT_ORIGIN):
    ProductionSeeder(stdout, style, origin=origin).run()
    stdout.write(style.SUCCESS("Production seed complete."))
