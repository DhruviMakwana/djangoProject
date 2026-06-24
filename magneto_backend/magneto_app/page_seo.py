"""Per-page SEO settings — one row per public route, edited via proxy models in admin."""

from django.db import models

PAGE_SEO_CHOICES = [
    ("home", "Home"),
    ("events", "Events"),
    ("events_enquire", "Events — Enquiry"),
    ("services", "Services"),
    ("about", "About"),
    ("clubroom", "Office & Space"),
    ("clubroom_enquire", "Club Room — Enquiry"),
    ("clubroom_offices_enquire", "Offizo — Enquiry"),
    ("store", "Store"),
    ("food_zone", "Food Zone"),
    ("fun_games", "Fun & Games"),
    ("movies", "Movies"),
    ("contact", "Contact"),
    ("privacy", "Privacy Policy"),
    ("mall_map", "Mall Map"),
    ("pr_media", "PR & Media"),
    ("offers", "Offers"),
]

PAGE_SEO_KEYS = [key for key, _ in PAGE_SEO_CHOICES]


class PageSeo(models.Model):
    page = models.CharField(
        max_length=48,
        choices=PAGE_SEO_CHOICES,
        unique=True,
        db_index=True,
    )
    meta_title = models.CharField(
        max_length=120,
        blank=True,
        default="",
        help_text="Browser tab and search result title (leave blank to use site default).",
    )
    meta_description = models.TextField(
        blank=True,
        default="",
        help_text="Short summary for Google and social previews.",
    )
    meta_keywords = models.TextField(
        blank=True,
        default="",
        help_text="Comma-separated keywords, e.g. shopping mall Raipur, PVR Magneto.",
    )

    class Meta:
        verbose_name = "Page SEO"
        verbose_name_plural = "Page SEO"

    def __str__(self):
        label = self.get_page_display()
        if self.meta_title:
            return f"{label} — {self.meta_title}"
        return f"{label} SEO"


def _make_seo_proxy(page_key, class_name, admin_label):
    class Meta:
        proxy = True
        verbose_name = admin_label
        verbose_name_plural = admin_label

    return type(
        class_name,
        (PageSeo,),
        {
            "Meta": Meta,
            "__module__": __name__,
        },
    )


def _seo_admin_label(page_key):
    display = dict(PAGE_SEO_CHOICES).get(page_key, page_key.replace("_", " ").title())
    return f"{display} SEO Settings"


# Proxy models — each appears under its page module in the admin sidebar.
HomeSeo = _make_seo_proxy("home", "HomeSeo", _seo_admin_label("home"))
EventsSeo = _make_seo_proxy("events", "EventsSeo", _seo_admin_label("events"))
EventsEnquireSeo = _make_seo_proxy(
    "events_enquire", "EventsEnquireSeo", _seo_admin_label("events_enquire")
)
ServicesSeo = _make_seo_proxy("services", "ServicesSeo", _seo_admin_label("services"))
AboutSeo = _make_seo_proxy("about", "AboutSeo", _seo_admin_label("about"))
ClubroomSeo = _make_seo_proxy("clubroom", "ClubroomSeo", _seo_admin_label("clubroom"))
ClubroomEnquireSeo = _make_seo_proxy(
    "clubroom_enquire", "ClubroomEnquireSeo", _seo_admin_label("clubroom_enquire")
)
ClubroomOfficesEnquireSeo = _make_seo_proxy(
    "clubroom_offices_enquire",
    "ClubroomOfficesEnquireSeo",
    _seo_admin_label("clubroom_offices_enquire"),
)
StoreSeo = _make_seo_proxy("store", "StoreSeo", _seo_admin_label("store"))
FoodZoneSeo = _make_seo_proxy("food_zone", "FoodZoneSeo", _seo_admin_label("food_zone"))
FunGamesSeo = _make_seo_proxy("fun_games", "FunGamesSeo", _seo_admin_label("fun_games"))
MoviesSeo = _make_seo_proxy("movies", "MoviesSeo", _seo_admin_label("movies"))
ContactSeo = _make_seo_proxy("contact", "ContactSeo", _seo_admin_label("contact"))
PrivacySeo = _make_seo_proxy("privacy", "PrivacySeo", _seo_admin_label("privacy"))
MallMapSeo = _make_seo_proxy("mall_map", "MallMapSeo", _seo_admin_label("mall_map"))
PrMediaSeo = _make_seo_proxy("pr_media", "PrMediaSeo", _seo_admin_label("pr_media"))
OffersSeo = _make_seo_proxy("offers", "OffersSeo", _seo_admin_label("offers"))

PAGE_SEO_PROXY_MODELS = [
    ("home", HomeSeo),
    ("events", EventsSeo),
    ("events_enquire", EventsEnquireSeo),
    ("services", ServicesSeo),
    ("about", AboutSeo),
    ("clubroom", ClubroomSeo),
    ("clubroom_enquire", ClubroomEnquireSeo),
    ("clubroom_offices_enquire", ClubroomOfficesEnquireSeo),
    ("store", StoreSeo),
    ("food_zone", FoodZoneSeo),
    ("fun_games", FunGamesSeo),
    ("movies", MoviesSeo),
    ("contact", ContactSeo),
    ("privacy", PrivacySeo),
    ("mall_map", MallMapSeo),
    ("pr_media", PrMediaSeo),
    ("offers", OffersSeo),
]
