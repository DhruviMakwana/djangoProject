"""Per-page PageBannerSlide proxy models — extra slides beyond the 3 hero banner fields."""

from magneto_app.models import PageBannerSlide

PAGE_BANNER_PAGE_CHOICES = PageBannerSlide.PAGE_CHOICES


def _make_banner_proxy(page_key, class_name, label):
    class Meta:
        proxy = True
        verbose_name = f"{label} Extra Banner Slide"
        verbose_name_plural = f"{label} Extra Banner Slides"

    return type(
        class_name,
        (PageBannerSlide,),
        {
            "Meta": Meta,
            "__module__": __name__,
        },
    )


def _banner_label(page_key):
    return dict(PAGE_BANNER_PAGE_CHOICES).get(page_key, page_key.replace("_", " ").title())


EventsPageBannerSlide = _make_banner_proxy("events", "EventsPageBannerSlide", _banner_label("events"))
StorePageBannerSlide = _make_banner_proxy("store", "StorePageBannerSlide", _banner_label("store"))
FoodZonePageBannerSlide = _make_banner_proxy("food_zone", "FoodZonePageBannerSlide", _banner_label("food_zone"))
FunGamesPageBannerSlide = _make_banner_proxy("fun_games", "FunGamesPageBannerSlide", _banner_label("fun_games"))
ClubroomPageBannerSlide = _make_banner_proxy("clubroom", "ClubroomPageBannerSlide", _banner_label("clubroom"))
OfficesPageBannerSlide = _make_banner_proxy("offices", "OfficesPageBannerSlide", _banner_label("offices"))
MoviesPageBannerSlide = _make_banner_proxy("movies", "MoviesPageBannerSlide", _banner_label("movies"))
ServicesPageBannerSlide = _make_banner_proxy("services", "ServicesPageBannerSlide", _banner_label("services"))
ContactPageBannerSlide = _make_banner_proxy("contact", "ContactPageBannerSlide", _banner_label("contact"))
AboutPageBannerSlide = _make_banner_proxy("about", "AboutPageBannerSlide", _banner_label("about"))
OffersPageBannerSlide = _make_banner_proxy("offers", "OffersPageBannerSlide", _banner_label("offers"))
PrMediaPageBannerSlide = _make_banner_proxy("pr_media", "PrMediaPageBannerSlide", _banner_label("pr_media"))

PAGE_BANNER_PROXY_MODELS = [
    ("events", EventsPageBannerSlide),
    ("store", StorePageBannerSlide),
    ("food_zone", FoodZonePageBannerSlide),
    ("fun_games", FunGamesPageBannerSlide),
    ("clubroom", ClubroomPageBannerSlide),
    ("offices", OfficesPageBannerSlide),
    ("movies", MoviesPageBannerSlide),
    ("services", ServicesPageBannerSlide),
    ("contact", ContactPageBannerSlide),
    ("about", AboutPageBannerSlide),
    ("offers", OffersPageBannerSlide),
    ("pr_media", PrMediaPageBannerSlide),
]
