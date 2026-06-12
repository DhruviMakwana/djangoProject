from django.apps import AppConfig


class MagnetoAppConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'magneto_app'

    def ready(self):
        from django.contrib import admin
        
        original_get_app_list = admin.AdminSite.get_app_list
        
        def custom_get_app_list(self_site, request, app_label=None):
            app_list = original_get_app_list(self_site, request, app_label)
            
            MODULE_MAPPING = {
                # Shared banner slides (Store, Food Zone, Events, Fun & Games, Clubroom)
                'PageBannerSlide': '0. Page Banner Slides',

                # Home Page Module
                'HeroSectionHome': '1. Home Page Module',
                'IconicBoutiqueSection': '1. Home Page Module',
                'IconicBoutiqueBrand': '1. Home Page Module',
                'ExtraordinarySection': '1. Home Page Module',
                'ExtraordinaryExperience': '1. Home Page Module',
                'VideoShowcaseSection': '1. Home Page Module',
                'DiningSection': '1. Home Page Module',
                'DiningSpot': '1. Home Page Module',
                'NewsletterSection': '1. Home Page Module',
                'NewsletterMarqueeItem': '1. Home Page Module',
                'NewsletterSubscriber': '1. Home Page Module',
                'HomeEventsSection': '1. Home Page Module',

                # Events Page Module
                'EventHero': '2. Events Page Module',
                'EventHighlight': '2. Events Page Module',
                'FeaturedEvent': '2. Events Page Module',
                'UpcomingEvent': '2. Events Page Module',

                # Services Page Module
                'ServiceHero': '3. Services Page Module',
                'ServiceItem': '3. Services Page Module',

                # About Page Module
                'AboutHero': '4. About Page Module',
                'AboutMetric': '4. About Page Module',
                'AboutSplitSection': '4. About Page Module',
                'AboutStrip': '4. About Page Module',
                'AboutPillar': '4. About Page Module',
                'AboutGalleryImage': '4. About Page Module',
                'AboutCta': '4. About Page Module',

                # Office & Space (/clubroom) — club venues + embedded offices
                'ClubroomHero': '5. Office & Space Module',
                'ClubroomMarqueeItem': '5. Office & Space Module',
                'ClubroomFeaturedHeader': '5. Office & Space Module',
                'ClubroomFeaturedNight': '5. Office & Space Module',
                'ClubroomHighlightsHeader': '5. Office & Space Module',
                'ClubroomHighlight': '5. Office & Space Module',
                'ClubroomVenueSection': '5. Office & Space Module',
                'ClubroomVenueItem': '5. Office & Space Module',
                'ClubroomCta': '5. Office & Space Module',
                'OfficesHero': '5. Office & Space Module',
                'OfficesStat': '5. Office & Space Module',
                'OfficesSplitSection': '5. Office & Space Module',
                'OfficesOperationsHeader': '5. Office & Space Module',
                'OfficesService': '5. Office & Space Module',
                'OfficesCta': '5. Office & Space Module',

                # Store Page Module
                'StoreHero': '6. Store Page Module',
                'StoreBrand': '6. Store Page Module',

                # Food Zone Page Module
                'FoodZoneHero': '7. Food Zone Page Module',
                'FoodZoneRestaurant': '7. Food Zone Page Module',

                # Fun & Games Page Module
                'FunGamesHero': '8. Fun & Games Page Module',
                'FunGamesStat': '8. Fun & Games Page Module',
                'FunGamesBanner': '8. Fun & Games Page Module',
                'FunGamesFeature': '8. Fun & Games Page Module',
                'FunGamesStory': '8. Fun & Games Page Module',
                'FunGamesPass': '8. Fun & Games Page Module',
                'FunGamesCta': '8. Fun & Games Page Module',

                # Movies Page Module
                'MovieHero': '9. Movies Page Module',
                'MovieExperience': '9. Movies Page Module',
                'Movie': '9. Movies Page Module',
                'MovieCategorySection': '9. Movies Page Module',
                'MovieMarquee': '9. Movies Page Module',
                'MovieCta': '9. Movies Page Module',

                # Contact page content (footer → Contact Us)
                'ContactHero': '10. Contact Page Module',
                'ContactMarqueeItem': '10. Contact Page Module',
                'ContactStat': '10. Contact Page Module',
                'ContactReachInfo': '10. Contact Page Module',
                'ContactBottomCta': '10. Contact Page Module',

                # Form submissions from site enquiry forms
                'ContactInquiry': '11. Enquiry Submissions',

                # Legal / Policy Module
                'PrivacyPolicy': '12. Legal / Policy Module',

                # Mall Map Module (footer → Floor Map)
                'MallMapStore': '13. Mall Map Module',
                'FloorPlan': '13. Mall Map Module',

                # PR & Media Module
                'PrMediaHero': '14. PR & Media Module',
                'PrMediaItem': '14. PR & Media Module',
            }
            
            virtual_apps = {}
            for app in app_list:
                app_label_orig = app['app_label']
                if app_label_orig in ('auth', 'auditlog'):
                    virtual_apps[app_label_orig] = app
                    continue
                    
                for model in app['models']:
                    model_name = model['object_name']
                    
                    # Merge custom User model into Authentication & Authorization (auth)
                    if model_name == 'User':
                        if 'auth' not in virtual_apps:
                            virtual_apps['auth'] = {
                                'name': 'Authentication and Authorization',
                                'app_label': 'auth',
                                'app_url': '/admin/auth/',
                                'has_module_perms': True,
                                'models': []
                            }
                        virtual_apps['auth']['models'].append(model)
                        continue
                        
                    module_name = MODULE_MAPPING.get(model_name)
                    if module_name:
                        virtual_app_label = module_name.lower().replace(" ", "_").replace(".", "").replace("&", "and")
                        if virtual_app_label not in virtual_apps:
                            virtual_apps[virtual_app_label] = {
                                'name': module_name,
                                'app_label': virtual_app_label,
                                'app_url': f'/admin/{app_label_orig}/',
                                'has_module_perms': True,
                                'models': []
                            }
                        virtual_apps[virtual_app_label]['models'].append(model)
                    else:
                        # Keep it in original app
                        if app_label_orig not in virtual_apps:
                            virtual_apps[app_label_orig] = {
                                'name': app['name'],
                                'app_label': app_label_orig,
                                'app_url': app['app_url'],
                                'has_module_perms': app['has_module_perms'],
                                'models': []
                            }
                        virtual_apps[app_label_orig]['models'].append(model)
            
            new_app_list = [app for app in virtual_apps.values() if app.get('models')]

            def sort_key(app):
                lbl = app['app_label']
                if lbl == 'auth':
                    return '00_auth'
                if lbl == 'auditlog':
                    return '01_auditlog'
                return lbl
                
            new_app_list.sort(key=sort_key)
            return new_app_list

        admin.AdminSite.get_app_list = custom_get_app_list
