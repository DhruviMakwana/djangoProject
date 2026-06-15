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

        from . import signals  # noqa: F401 — register image compression on save

        original_get_app_list = admin.AdminSite.get_app_list

        MODULE_MAPPING = {
            "PageBannerSlide": "0. Page Banner Slides",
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
            "EventHero": "2. Events Page Module",
            "EventHighlight": "2. Events Page Module",
            "FeaturedEvent": "2. Events Page Module",
            "UpcomingEvent": "2. Events Page Module",
            "ServiceHero": "3. Services Page Module",
            "ServiceItem": "3. Services Page Module",
            "AboutHero": "4. About Page Module",
            "AboutMetric": "4. About Page Module",
            "AboutOverviewFootnote": "4. About Page Module",
            "AboutSplitSection": "4. About Page Module",
            "AboutHighlightSection": "4. About Page Module",
            "AboutHighlightCard": "4. About Page Module",
            "ClubroomHero": "5. Office & Space Module",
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
            "StoreHero": "6. Store Page Module",
            "StoreBrand": "6. Store Page Module",
            "FoodZoneHero": "7. Food Zone Page Module",
            "FoodZoneRestaurant": "7. Food Zone Page Module",
            "FunGamesHero": "8. Fun & Games Page Module",
            "FunGamesStat": "8. Fun & Games Page Module",
            "FunGamesBanner": "8. Fun & Games Page Module",
            "FunGamesFeature": "8. Fun & Games Page Module",
            "FunGamesStory": "8. Fun & Games Page Module",
            "FunGamesPass": "8. Fun & Games Page Module",
            "FunGamesCta": "8. Fun & Games Page Module",
            "MovieHero": "9. Movies Page Module",
            "MovieExperience": "9. Movies Page Module",
            "Movie": "9. Movies Page Module",
            "MovieCategorySection": "9. Movies Page Module",
            "MovieMarquee": "9. Movies Page Module",
            "MovieCta": "9. Movies Page Module",
            "ContactHero": "10. Contact Page Module",
            "ContactMarqueeItem": "10. Contact Page Module",
            "ContactStat": "10. Contact Page Module",
            "ContactReachInfo": "10. Contact Page Module",
            "ContactBottomCta": "10. Contact Page Module",
            "ContactInquiry": "11. Enquiry Submissions",
            "PrivacyPolicy": "12. Legal / Policy Module",
            "MallMapStore": "13. Mall Map Module",
            "FloorPlan": "13. Mall Map Module",
            "PrMediaHero": "14. PR & Media Module",
            "PrMediaItem": "14. PR & Media Module",
            "OffersHero": "15. Offers Page Module",
            "OfferCard": "15. Offers Page Module",
        }

        # Order models inside each module (top → bottom as on the live site).
        MODEL_ORDER = {
            "PageBannerSlide": 0,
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
            "EventHero": 1,
            "EventHighlight": 2,
            "FeaturedEvent": 3,
            "UpcomingEvent": 4,
            "ServiceHero": 1,
            "ServiceItem": 2,
            "AboutHero": 1,
            "AboutMetric": 2,
            "AboutOverviewFootnote": 3,
            "AboutHighlightSection": 4,
            "AboutHighlightCard": 5,
            "AboutSplitSection": 6,
            "ClubroomHero": 1,
            "ClubroomMarqueeItem": 2,
            "ClubroomFeaturedHeader": 3,
            "ClubroomFeaturedNight": 4,
            "ClubroomCta": 5,
            "ClubroomBrandCollabHeader": 6,
            "ClubroomBrandCollabCard": 7,
            "OfficesHero": 8,
            "OfficesStat": 9,
            "OfficesSplitSection": 10,
            "OfficesOperationsHeader": 11,
            "OfficesService": 12,
            "OfficesCta": 13,
            "StoreHero": 1,
            "StoreBrand": 2,
            "FoodZoneHero": 1,
            "FoodZoneRestaurant": 2,
            "FunGamesHero": 1,
            "FunGamesStat": 2,
            "FunGamesBanner": 3,
            "FunGamesFeature": 4,
            "FunGamesStory": 5,
            "FunGamesPass": 6,
            "FunGamesCta": 7,
            "MovieHero": 1,
            "MovieExperience": 2,
            "Movie": 3,
            "MovieCategorySection": 4,
            "MovieMarquee": 5,
            "MovieCta": 6,
            "ContactHero": 1,
            "ContactMarqueeItem": 2,
            "ContactStat": 3,
            "ContactReachInfo": 4,
            "ContactBottomCta": 5,
            "ContactInquiry": 1,
            "PrivacyPolicy": 1,
            "MallMapStore": 1,
            "FloorPlan": 2,
            "PrMediaHero": 1,
            "PrMediaItem": 2,
            "OffersHero": 1,
            "OfferCard": 2,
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
