from django.contrib import admin
from .models import (
    User,
    HeroSectionHome,
    IconicBoutiqueSection,
    IconicBoutiqueBrand,
    ExtraordinarySection,
    ExtraordinaryExperience,
    VideoShowcaseSection,
    DiningSection,
    DiningSpot,
    NewsletterSection,
    NewsletterMarqueeItem,
    NewsletterSubscriber,
    EventHero,
    EventHighlight,
    FeaturedEvent,
    UpcomingEvent,
    ServiceHero,
    ServiceItem,
    AboutHero,
    AboutMetric,
    AboutSplitSection,
    AboutStrip,
    AboutPillar,
    AboutGalleryImage,
    AboutCta,
    ClubroomHero,
    ClubroomMarqueeItem,
    ClubroomFeaturedHeader,
    ClubroomFeaturedNight,
    ClubroomHighlightsHeader,
    ClubroomHighlight,
    ClubroomVenueSection,
    ClubroomVenueItem,
    ClubroomCta,
    OfficesHero,
    OfficesStat,
    OfficesSplitSection,
    OfficesOperationsHeader,
    OfficesService,
    OfficesInventoryHeader,
    OfficesSuite,
    OfficesCta,
    StoreHero,
    StoreBrand,
    FoodZoneHero,
    FoodZoneRestaurant,
    FunGamesHero,
    FunGamesStat,
    FunGamesBanner,
    FunGamesFeature,
    FunGamesStory,
    FunGamesPass,
    FunGamesCta,
    MovieHero,
    MovieExperience,
    Movie,
    MovieCategorySection,
    MovieMarquee,
    MovieCta,
    ContactInquiry,
    ContactHero,
    ContactMarqueeItem,
    ContactStat,
    ContactReachInfo,
    ContactDepartment,
    ContactBottomCta,
    PrivacyPolicy,
    MallMapStore,
    FloorPlan
)



@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ['username', 'email', 'phone', 'is_staff']
    search_fields = ['username', 'email', 'phone']


@admin.register(HeroSectionHome)
class HeroSectionHomeAdmin(admin.ModelAdmin):
    list_display = ['title', 'tagline', 'stat1_number', 'stat2_number', 'stat3_number']


@admin.register(IconicBoutiqueSection)
class IconicBoutiqueSectionAdmin(admin.ModelAdmin):
    list_display = ['title', 'tag']


@admin.register(IconicBoutiqueBrand)
class IconicBoutiqueBrandAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'order', 'font_family']
    list_editable = ['order']
    search_fields = ['name', 'category']


@admin.register(ExtraordinarySection)
class ExtraordinarySectionAdmin(admin.ModelAdmin):
    list_display = ['title', 'tag']


@admin.register(ExtraordinaryExperience)
class ExtraordinaryExperienceAdmin(admin.ModelAdmin):
    list_display = ['title', 'icon', 'order', 'link_text']
    list_editable = ['order']


@admin.register(VideoShowcaseSection)
class VideoShowcaseSectionAdmin(admin.ModelAdmin):
    list_display = ['title', 'tag', 'youtube_embed_url']


@admin.register(DiningSection)
class DiningSectionAdmin(admin.ModelAdmin):
    list_display = ['title', 'subtitle']


@admin.register(DiningSpot)
class DiningSpotAdmin(admin.ModelAdmin):
    list_display = ['title', 'tag', 'order', 'link']
    list_editable = ['order']


@admin.register(NewsletterSection)
class NewsletterSectionAdmin(admin.ModelAdmin):
    list_display = ['title', 'tag']


@admin.register(NewsletterMarqueeItem)
class NewsletterMarqueeItemAdmin(admin.ModelAdmin):
    list_display = ['text', 'order']
    list_editable = ['order']


@admin.register(NewsletterSubscriber)
class NewsletterSubscriberAdmin(admin.ModelAdmin):
    list_display = ['email', 'subscribed_at']
    search_fields = ['email']
    readonly_fields = ['subscribed_at']


@admin.register(EventHero)
class EventHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'eyebrow', 'season']


@admin.register(EventHighlight)
class EventHighlightAdmin(admin.ModelAdmin):
    list_display = ['title', 'eyebrow', 'order', 'cta']
    list_editable = ['order']


@admin.register(FeaturedEvent)
class FeaturedEventAdmin(admin.ModelAdmin):
    list_display = ['title', 'tag', 'event_date', 'time', 'order']
    list_editable = ['order']


@admin.register(UpcomingEvent)
class UpcomingEventAdmin(admin.ModelAdmin):
    list_display = ['title', 'tag', 'event_date', 'order']
    list_editable = ['order']


@admin.register(ServiceHero)
class ServiceHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'tag']


@admin.register(ServiceItem)
class ServiceItemAdmin(admin.ModelAdmin):
    list_display = ['title', 'order', 'is_active']
    list_editable = ['order', 'is_active']


@admin.register(AboutHero)
class AboutHeroAdmin(admin.ModelAdmin):
    list_display = ['eyebrow', 'pill', 'title']


@admin.register(AboutMetric)
class AboutMetricAdmin(admin.ModelAdmin):
    list_display = ['value', 'label', 'order']
    list_editable = ['order']


@admin.register(AboutSplitSection)
class AboutSplitSectionAdmin(admin.ModelAdmin):
    list_display = ['kicker', 'title', 'order', 'is_reverse']
    list_editable = ['order', 'is_reverse']


@admin.register(AboutStrip)
class AboutStripAdmin(admin.ModelAdmin):
    list_display = ['kicker', 'title']


@admin.register(AboutPillar)
class AboutPillarAdmin(admin.ModelAdmin):
    list_display = ['title', 'order']
    list_editable = ['order']


@admin.register(AboutGalleryImage)
class AboutGalleryImageAdmin(admin.ModelAdmin):
    list_display = ['alt_text', 'is_tall', 'order']
    list_editable = ['is_tall', 'order']


@admin.register(AboutCta)
class AboutCtaAdmin(admin.ModelAdmin):
    list_display = ['title', 'btn_text']


# Clubroom Page
@admin.register(ClubroomHero)
class ClubroomHeroAdmin(admin.ModelAdmin):
    list_display = ['title_prefix', 'title_glow', 'pill1', 'pill2']


@admin.register(ClubroomMarqueeItem)
class ClubroomMarqueeItemAdmin(admin.ModelAdmin):
    list_display = ['text', 'order']
    list_editable = ['order']


@admin.register(ClubroomFeaturedHeader)
class ClubroomFeaturedHeaderAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker']


@admin.register(ClubroomFeaturedNight)
class ClubroomFeaturedNightAdmin(admin.ModelAdmin):
    list_display = ['title', 'tag', 'order']
    list_editable = ['order']


@admin.register(ClubroomHighlightsHeader)
class ClubroomHighlightsHeaderAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker']


@admin.register(ClubroomHighlight)
class ClubroomHighlightAdmin(admin.ModelAdmin):
    list_display = ['title', 'order']
    list_editable = ['order']


@admin.register(ClubroomVenueSection)
class ClubroomVenueSectionAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker', 'order']
    list_editable = ['order']


@admin.register(ClubroomVenueItem)
class ClubroomVenueItemAdmin(admin.ModelAdmin):
    list_display = ['name', 'section', 'vibe', 'order']
    list_editable = ['order']


@admin.register(ClubroomCta)
class ClubroomCtaAdmin(admin.ModelAdmin):
    list_display = ['title', 'btn_text']


# Offices Page
@admin.register(OfficesHero)
class OfficesHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker']


@admin.register(OfficesStat)
class OfficesStatAdmin(admin.ModelAdmin):
    list_display = ['value', 'label', 'order']
    list_editable = ['order']


@admin.register(OfficesSplitSection)
class OfficesSplitSectionAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker', 'order', 'is_reverse']
    list_editable = ['order', 'is_reverse']


@admin.register(OfficesOperationsHeader)
class OfficesOperationsHeaderAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker']


@admin.register(OfficesService)
class OfficesServiceAdmin(admin.ModelAdmin):
    list_display = ['title', 'order']
    list_editable = ['order']


@admin.register(OfficesInventoryHeader)
class OfficesInventoryHeaderAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker']


@admin.register(OfficesSuite)
class OfficesSuiteAdmin(admin.ModelAdmin):
    list_display = ['title', 'order']
    list_editable = ['order']


@admin.register(OfficesCta)
class OfficesCtaAdmin(admin.ModelAdmin):
    list_display = ['title', 'btn_text']


# Store Page
@admin.register(StoreHero)
class StoreHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'tagline', 'stat1_num', 'stat2_num', 'stat3_num']


@admin.register(StoreBrand)
class StoreBrandAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'floor', 'size', 'is_featured_slide', 'order']
    list_editable = ['order', 'size', 'is_featured_slide']
    search_fields = ['name', 'category', 'floor']


# Food Zone Page
@admin.register(FoodZoneHero)
class FoodZoneHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'tagline', 'stat1_num', 'stat2_num', 'stat3_num']


@admin.register(FoodZoneRestaurant)
class FoodZoneRestaurantAdmin(admin.ModelAdmin):
    list_display = ['name', 'cuisine', 'category', 'place', 'floor', 'is_open', 'order']
    list_editable = ['order', 'is_open']
    search_fields = ['name', 'cuisine', 'category']


# Fun & Games Page
@admin.register(FunGamesHero)
class FunGamesHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker']


@admin.register(FunGamesStat)
class FunGamesStatAdmin(admin.ModelAdmin):
    list_display = ['value', 'label', 'order']
    list_editable = ['order']


@admin.register(FunGamesBanner)
class FunGamesBannerAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker']


@admin.register(FunGamesFeature)
class FunGamesFeatureAdmin(admin.ModelAdmin):
    list_display = ['title', 'tag', 'order']
    list_editable = ['order']


@admin.register(FunGamesStory)
class FunGamesStoryAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker']


@admin.register(FunGamesPass)
class FunGamesPassAdmin(admin.ModelAdmin):
    list_display = ['title', 'tag', 'order']
    list_editable = ['order']


@admin.register(FunGamesCta)
class FunGamesCtaAdmin(admin.ModelAdmin):
    list_display = ['title', 'btn_text']


# Movies Page
@admin.register(MovieHero)
class MovieHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'eyebrow', 'formats']


@admin.register(MovieExperience)
class MovieExperienceAdmin(admin.ModelAdmin):
    list_display = ['title', 'order']
    list_editable = ['order']


@admin.register(Movie)
class MovieAdmin(admin.ModelAdmin):
    list_display = ['title', 'genre', 'rating', 'duration', 'category', 'is_spotlight', 'order']
    list_editable = ['order', 'is_spotlight']
    search_fields = ['title', 'genre', 'category']


@admin.register(MovieCategorySection)
class MovieCategorySectionAdmin(admin.ModelAdmin):
    list_display = ['title', 'slug', 'eyebrow', 'use_band', 'order']
    list_editable = ['order', 'use_band']


@admin.register(MovieMarquee)
class MovieMarqueeAdmin(admin.ModelAdmin):
    list_display = ['text']


@admin.register(MovieCta)
class MovieCtaAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker']


@admin.register(ContactInquiry)
class ContactInquiryAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'inquiry_type', 'subject', 'submitted_at']
    list_filter = ['inquiry_type', 'submitted_at']
    search_fields = ['name', 'email', 'subject', 'message']
    readonly_fields = ['name', 'email', 'phone', 'subject', 'inquiry_type', 'message', 'submitted_at']

    def has_add_permission(self, request):
        return False


@admin.register(ContactHero)
class ContactHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'season_text', 'languages_text']


@admin.register(ContactMarqueeItem)
class ContactMarqueeItemAdmin(admin.ModelAdmin):
    list_display = ['text', 'order']
    list_editable = ['order']


@admin.register(ContactStat)
class ContactStatAdmin(admin.ModelAdmin):
    list_display = ['value', 'label', 'order']
    list_editable = ['order']


@admin.register(ContactReachInfo)
class ContactReachInfoAdmin(admin.ModelAdmin):
    list_display = ['reach_title', 'address', 'phone', 'email']


@admin.register(ContactDepartment)
class ContactDepartmentAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker', 'order', 'cta_text']
    list_editable = ['order']
    search_fields = ['title', 'kicker']


@admin.register(ContactBottomCta)
class ContactBottomCtaAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker', 'btn_text']


@admin.register(PrivacyPolicy)
class PrivacyPolicyAdmin(admin.ModelAdmin):
    list_display = ['title', 'updated_at']







@admin.register(MallMapStore)
class MallMapStoreAdmin(admin.ModelAdmin):
    list_display = ['name', 'id_code', 'category', 'floor_id', 'block_index', 'zone', 'popular', 'order']
    list_editable = ['order', 'popular']
    list_filter = ['floor_id', 'category', 'zone', 'popular']
    search_fields = ['name', 'category', 'id_code', 'description']


@admin.register(FloorPlan)
class FloorPlanAdmin(admin.ModelAdmin):
    list_display = ['floor_id', 'image']

