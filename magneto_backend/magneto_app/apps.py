import re

from django.apps import AppConfig


def _clean_admin_label(name):
    """Strip legacy numeric prefixes from model labels shown in the sidebar."""
    if not name:
        return name
    return re.sub(r"^\d+\.\s*", "", str(name)).strip()


def _module_sort_key(app):
    label = app.get("app_label", "")
    if label == "auth":
        return (-1, 0, label)
    if label == "auditlog":
        return (-1, 1, label)
    match = re.match(r"^(\d+)\.", app.get("name", ""))
    if match:
        return (0, int(match.group(1)), label)
    return (1, 999, label)


class MagnetoAppConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "magneto_app"

    def ready(self):
        from django.contrib import admin

        from . import page_seo_admin  # noqa: F401 — register SEO proxy admins
        from . import page_banner_admin  # noqa: F401 — register banner slide proxy admins
        from . import signals  # noqa: F401 — register image compression on save

        original_get_app_list = admin.AdminSite.get_app_list

        MODULE_MAPPING = {
            "PageBannerSlide": "0. Page Banner Slides",
            "HomeSeo": "1. Home Page Module",
            "HeroSectionHome": "1. Home Page Module",
            "HomeEventsSection": "1. Home Page Module",
            "IconicBoutiqueSection": "1. Home Page Module",
            "IconicBoutiqueBrand": "1. Home Page Module",
            "ExtraordinarySection": "1. Home Page Module",
            "ExtraordinaryExperience": "1. Home Page Module",
            "VideoShowcaseSection": "1. Home Page Module",
            "DiningSection": "1. Home Page Module",
            "DiningSpot": "1. Home Page Module",
            "NewsletterSection": "1. Home Page Module",
            "NewsletterMarqueeItem": "1. Home Page Module",
            "NewsletterSubscriber": "1. Home Page Module",
            "EventsSeo": "2. Events Page Module",
            "EventHero": "2. Events Page Module",
            "EventsPageBannerSlide": "2. Events Page Module",
            "EventHighlight": "2. Events Page Module",
            "FeaturedEvent": "2. Events Page Module",
            "UpcomingEvent": "2. Events Page Module",
            "EventsEnquireSeo": "2. Events Page Module",
            "ServiceHero": "3. Services Page Module",
            "ServiceItem": "3. Services Page Module",
            "ServicesSeo": "3. Services Page Module",
            "ServicesPageBannerSlide": "3. Services Page Module",
            "AboutSeo": "4. About Page Module",
            "AboutHero": "4. About Page Module",
            "AboutPageBannerSlide": "4. About Page Module",
            "AboutMetric": "4. About Page Module",
            "AboutOverviewFootnote": "4. About Page Module",
            "AboutSplitSection": "4. About Page Module",
            "AboutHighlightSection": "4. About Page Module",
            "AboutHighlightCard": "4. About Page Module",
            "ClubroomSeo": "5. Office & Space Module",
            "ClubroomEnquireSeo": "5. Office & Space Module",
            "ClubroomOfficesEnquireSeo": "5. Office & Space Module",
            "ClubroomHero": "5. Office & Space Module",
            "ClubroomPageBannerSlide": "5. Office & Space Module",
            "ClubroomMarqueeItem": "5. Office & Space Module",
            "ClubroomFeaturedHeader": "5. Office & Space Module",
            "ClubroomFeaturedNight": "5. Office & Space Module",
            "ClubroomCta": "5. Office & Space Module",
            "ClubroomBrandCollabHeader": "5. Office & Space Module",
            "ClubroomBrandCollabCard": "5. Office & Space Module",
            "OfficesHero": "5. Office & Space Module",
            "OfficesStat": "5. Office & Space Module",
            "OfficesSplitSection": "5. Office & Space Module",
            "OfficesOperationsHeader": "5. Office & Space Module",
            "OfficesService": "5. Office & Space Module",
            "OfficesCta": "5. Office & Space Module",
            "OfficesPageBannerSlide": "5. Office & Space Module",
            "StoreSeo": "6. Store Page Module",
            "StoreHero": "6. Store Page Module",
            "StorePageBannerSlide": "6. Store Page Module",
            "StoreBrand": "6. Store Page Module",
            "FoodZoneSeo": "7. Food Zone Page Module",
            "FoodZoneHero": "7. Food Zone Page Module",
            "FoodZonePageBannerSlide": "7. Food Zone Page Module",
            "FoodZoneRestaurant": "7. Food Zone Page Module",
            "FunGamesSeo": "8. Fun & Games Page Module",
            "FunGamesHero": "8. Fun & Games Page Module",
            "FunGamesPageBannerSlide": "8. Fun & Games Page Module",
            "FunGamesStat": "8. Fun & Games Page Module",
            "FunGamesBanner": "8. Fun & Games Page Module",
            "FunGamesFeature": "8. Fun & Games Page Module",
            "FunGamesStory": "8. Fun & Games Page Module",
            "FunGamesPass": "8. Fun & Games Page Module",
            "FunGamesCta": "8. Fun & Games Page Module",
            "MoviesSeo": "9. Movies Page Module",
            "MovieHero": "9. Movies Page Module",
            "MoviesPageBannerSlide": "9. Movies Page Module",
            "MovieExperience": "9. Movies Page Module",
            "Movie": "9. Movies Page Module",
            "MovieCategorySection": "9. Movies Page Module",
            "MovieMarquee": "9. Movies Page Module",
            "MovieCta": "9. Movies Page Module",
            "ContactSeo": "10. Contact Page Module",
            "ContactHero": "10. Contact Page Module",
            "ContactPageBannerSlide": "10. Contact Page Module",
            "ContactMarqueeItem": "10. Contact Page Module",
            "ContactStat": "10. Contact Page Module",
            "ContactReachInfo": "10. Contact Page Module",
            "ContactBottomCta": "10. Contact Page Module",
            "ContactInquiry": "11. Enquiry Submissions",
            "PrivacySeo": "12. Legal / Policy Module",
            "PrivacyPolicy": "12. Legal / Policy Module",
            "MallMapSeo": "13. Mall Map Module",
            "MallMapStore": "13. Mall Map Module",
            "FloorPlan": "13. Mall Map Module",
            "PrMediaSeo": "14. PR & Media Module",
            "PrMediaHero": "14. PR & Media Module",
            "PrMediaPageBannerSlide": "14. PR & Media Module",
            "PrMediaItem": "14. PR & Media Module",
            "OffersSeo": "15. Offers Page Module",
            "OffersHero": "15. Offers Page Module",
            "OffersPageBannerSlide": "15. Offers Page Module",
            "OfferCard": "15. Offers Page Module",
        }

        # Order models inside each module (top → bottom as on the live site).
        MODEL_ORDER = {
            "PageBannerSlide": 0,
            "HomeSeo": 0,
            "HeroSectionHome": 1,
            "HomeEventsSection": 2,
            "IconicBoutiqueSection": 3,
            "IconicBoutiqueBrand": 4,
            "ExtraordinarySection": 5,
            "ExtraordinaryExperience": 6,
            "VideoShowcaseSection": 7,
            "DiningSection": 8,
            "DiningSpot": 9,
            "NewsletterSection": 10,
            "NewsletterMarqueeItem": 11,
            "NewsletterSubscriber": 12,
            "EventsSeo": 0,
            "EventHero": 1,
            "EventsPageBannerSlide": 2,
            "EventHighlight": 3,
            "FeaturedEvent": 4,
            "UpcomingEvent": 5,
            "EventsEnquireSeo": 6,
            "ServicesSeo": 0,
            "ServiceHero": 1,
            "ServicesPageBannerSlide": 2,
            "ServiceItem": 3,
            "AboutSeo": 0,
            "AboutHero": 1,
            "AboutPageBannerSlide": 2,
            "AboutMetric": 3,
            "AboutOverviewFootnote": 4,
            "AboutHighlightSection": 5,
            "AboutHighlightCard": 6,
            "AboutSplitSection": 7,
            "ClubroomSeo": 0,
            "ClubroomHero": 1,
            "ClubroomPageBannerSlide": 2,
            "ClubroomMarqueeItem": 3,
            "ClubroomFeaturedHeader": 4,
            "ClubroomFeaturedNight": 5,
            "ClubroomCta": 6,
            "ClubroomBrandCollabHeader": 7,
            "ClubroomBrandCollabCard": 8,
            "OfficesHero": 9,
            "OfficesPageBannerSlide": 10,
            "OfficesStat": 11,
            "OfficesSplitSection": 12,
            "OfficesOperationsHeader": 13,
            "OfficesService": 14,
            "OfficesCta": 15,
            "ClubroomEnquireSeo": 16,
            "ClubroomOfficesEnquireSeo": 17,
            "StoreSeo": 0,
            "StoreHero": 1,
            "StorePageBannerSlide": 2,
            "StoreBrand": 3,
            "FoodZoneSeo": 0,
            "FoodZoneHero": 1,
            "FoodZonePageBannerSlide": 2,
            "FoodZoneRestaurant": 3,
            "FunGamesSeo": 0,
            "FunGamesHero": 1,
            "FunGamesPageBannerSlide": 2,
            "FunGamesStat": 3,
            "FunGamesBanner": 4,
            "FunGamesFeature": 5,
            "FunGamesStory": 6,
            "FunGamesPass": 7,
            "FunGamesCta": 8,
            "MoviesSeo": 0,
            "MovieHero": 1,
            "MoviesPageBannerSlide": 2,
            "MovieExperience": 3,
            "Movie": 4,
            "MovieCategorySection": 5,
            "MovieMarquee": 6,
            "MovieCta": 7,
            "ContactSeo": 0,
            "ContactHero": 1,
            "ContactPageBannerSlide": 2,
            "ContactMarqueeItem": 3,
            "ContactStat": 4,
            "ContactReachInfo": 5,
            "ContactBottomCta": 6,
            "ContactInquiry": 1,
            "PrivacySeo": 0,
            "PrivacyPolicy": 1,
            "MallMapSeo": 0,
            "MallMapStore": 1,
            "FloorPlan": 2,
            "PrMediaSeo": 0,
            "PrMediaHero": 1,
            "PrMediaPageBannerSlide": 2,
            "PrMediaItem": 3,
            "OffersSeo": 0,
            "OffersHero": 1,
            "OffersPageBannerSlide": 2,
            "OfferCard": 3,
        }

        def custom_get_app_list(self_site, request, app_label=None):
            app_list = original_get_app_list(self_site, request, app_label)
            virtual_apps = {}

            for app in app_list:
                app_label_orig = app["app_label"]
                if app_label_orig in ("auth", "auditlog"):
                    virtual_apps[app_label_orig] = app
                    continue

                for model in app["models"]:
                    model_name = model["object_name"]
                    model["name"] = _clean_admin_label(model.get("name"))

                    if model_name == "User":
                        if "auth" not in virtual_apps:
                            virtual_apps["auth"] = {
                                "name": "Authentication and Authorization",
                                "app_label": "auth",
                                "app_url": "/admin/auth/",
                                "has_module_perms": True,
                                "models": [],
                            }
                        virtual_apps["auth"]["models"].append(model)
                        continue

                    module_name = MODULE_MAPPING.get(model_name)
                    if module_name:
                        virtual_app_label = (
                            module_name.lower()
                            .replace(" ", "_")
                            .replace(".", "")
                            .replace("&", "and")
                        )
                        if virtual_app_label not in virtual_apps:
                            virtual_apps[virtual_app_label] = {
                                "name": module_name,
                                "app_label": virtual_app_label,
                                "app_url": f"/admin/{app_label_orig}/",
                                "has_module_perms": True,
                                "models": [],
                            }
                        virtual_apps[virtual_app_label]["models"].append(model)
                    else:
                        if app_label_orig not in virtual_apps:
                            virtual_apps[app_label_orig] = {
                                "name": app["name"],
                                "app_label": app_label_orig,
                                "app_url": app["app_url"],
                                "has_module_perms": app["has_module_perms"],
                                "models": [],
                            }
                        virtual_apps[app_label_orig]["models"].append(model)

            new_app_list = [app for app in virtual_apps.values() if app.get("models")]

            for app in new_app_list:
                app["models"].sort(
                    key=lambda m: (
                        MODEL_ORDER.get(m["object_name"], 500),
                        _clean_admin_label(m.get("name", "")).lower(),
                    )
                )

            new_app_list.sort(key=_module_sort_key)
            return new_app_list

        admin.AdminSite.get_app_list = custom_get_app_list
