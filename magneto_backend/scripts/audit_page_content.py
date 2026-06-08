import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "magneto_backend.settings")
django.setup()

from magneto_app import models as m

AUDIT = {
    "Home (/)": [
        ("HeroSectionHome", m.HeroSectionHome),
        ("IconicBoutiqueBrand", m.IconicBoutiqueBrand),
        ("ExtraordinaryExperience", m.ExtraordinaryExperience),
        ("DiningSpot", m.DiningSpot),
        ("VideoShowcaseSection", m.VideoShowcaseSection),
        ("NewsletterMarqueeItem", m.NewsletterMarqueeItem),
    ],
    "About (/about)": [
        ("AboutHero", m.AboutHero),
        ("AboutMetric", m.AboutMetric),
        ("AboutSplitSection", m.AboutSplitSection),
        ("AboutPillar", m.AboutPillar),
        ("AboutGalleryImage", m.AboutGalleryImage),
    ],
    "Events (/events)": [
        ("EventHero", m.EventHero),
        ("EventHighlight", m.EventHighlight),
        ("FeaturedEvent", m.FeaturedEvent),
        ("UpcomingEvent", m.UpcomingEvent),
    ],
    "Services (/services)": [
        ("ServiceHero", m.ServiceHero),
        ("ServiceItem", m.ServiceItem),
    ],
    "Contact (/contact)": [
        ("ContactHero", m.ContactHero),
        ("ContactReachInfo", m.ContactReachInfo),
        ("ContactDepartment", m.ContactDepartment),
        ("ContactStat", m.ContactStat),
    ],
    "Offices (/offices)": [
        ("OfficesHero", m.OfficesHero),
        ("OfficesStat", m.OfficesStat),
        ("OfficesSplitSection", m.OfficesSplitSection),
    ],
    "Store (/store)": [
        ("StoreHero", m.StoreHero),
        ("StoreBrand", m.StoreBrand),
    ],
    "Food Zone (/food-zone)": [
        ("FoodZoneHero", m.FoodZoneHero),
        ("FoodZoneRestaurant", m.FoodZoneRestaurant),
    ],
    "Fun & Games (/fun-games)": [
        ("FunGamesHero", m.FunGamesHero),
        ("FunGamesFeature", m.FunGamesFeature),
        ("FunGamesPass", m.FunGamesPass),
        ("FunGamesStory", m.FunGamesStory),
    ],
    "Movies (/movies)": [
        ("MovieHero", m.MovieHero),
        ("Movie", m.Movie),
        ("MovieCategorySection", m.MovieCategorySection),
    ],
    "Clubroom (/clubroom)": [
        ("ClubroomHero", m.ClubroomHero),
        ("ClubroomHighlight", m.ClubroomHighlight),
        ("ClubroomFeaturedNight", m.ClubroomFeaturedNight),
        ("ClubroomVenueItem", m.ClubroomVenueItem),
    ],
    "Mall Map (/mall-map)": [
        ("MallMapStore", m.MallMapStore),
    ],
    "Privacy (/privacy)": [
        ("PrivacyPolicy", m.PrivacyPolicy),
    ],
}

PPT_PAGES = {"Home (/)", "About (/about)", "Events (/events)", "Offices (/offices)", "Contact (/contact)"}
PARTIAL = {"Offices (/offices)", "Home (/)"}  # known partial from PPT seed

for page, items in AUDIT.items():
    total = sum(cls.objects.count() for _, cls in items)
    detail = ", ".join(f"{name}={cls.objects.count()}" for name, cls in items)
    src = "PPT" if page in PPT_PAGES else ("demo seed" if total else "empty?")
    if page in PARTIAL:
        src = "PPT + demo gaps"
    print(f"{page} [{src}] total={total} :: {detail}")
