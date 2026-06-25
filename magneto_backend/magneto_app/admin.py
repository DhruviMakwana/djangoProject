"""
Django admin — only register models/fields that appear on the live site.

If a model or field is not rendered on the frontend, comment out its @admin.register
block (or exclude those fields) and note why, so editors are not misled.
"""
from django.contrib import admin
from .models import BANNER_CONTENT_HELP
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
    HomeEventsSection,
    EventHero,
    EventHighlight,
    FeaturedEvent,
    UpcomingEvent,
    ServiceHero,
    ServiceItem,
    AboutHero,
    AboutMetric,
    AboutOverviewFootnote,
    AboutSplitSection,
    AboutHighlightSection,
    AboutHighlightCard,
    ClubroomHero,
    ClubroomMarqueeItem,
    ClubroomFeaturedHeader,
    ClubroomFeaturedNight,
    ClubroomCta,
    ClubroomBrandCollabHeader,
    ClubroomBrandCollabCard,
    OfficesHero,
    OfficesStat,
    OfficesSplitSection,
    OfficesOperationsHeader,
    OfficesService,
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
    # ContactDepartment,  # not on frontend — admin block commented below
    ContactBottomCta,
    PrivacyPolicy,
    PrMediaHero,
    PrMediaItem,
    OffersHero,
    OfferCard,
    MallMapStore,
    FloorPlan,
    PageBannerSlide,
)

BANNER_FIELDSET = (
    "Banner display",
    {
        "fields": (
            "show_banner_content",
            "banner_image_url",
            "banner_image_2_url",
            "banner_image_3_url",
        ),
        "description": BANNER_CONTENT_HELP + " Up to 3 images rotate automatically on the live site.",
    },
)
HOME_BANNER_FIELDSET = (
    "Banner display",
    {
        "fields": ("show_banner_content",),
        "description": BANNER_CONTENT_HELP + " Home: controls the text column beside the slider.",
    },
)


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ['username', 'email', 'phone', 'is_staff']
    search_fields = ['username', 'email', 'phone']


@admin.register(HeroSectionHome)
class HeroSectionHomeAdmin(admin.ModelAdmin):
    list_display = ['title', 'tagline', 'show_banner_content', 'stat1_number', 'stat2_number', 'stat3_number']
    fieldsets = (
        HOME_BANNER_FIELDSET,
        ("Hero copy", {"fields": ("tagline", "title", "subtitle", "btn1_text", "btn1_link", "btn2_text", "btn2_link")}),
        ("Stats", {"fields": ("stat1_number", "stat1_label", "stat2_number", "stat2_label", "stat3_number","stat3_label","stat4_number", "stat4_label", )}),
        ("Slider images", {"fields": ("image1_url", "image2_url", "image3_url")}),
    )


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


@admin.register(HomeEventsSection)
class HomeEventsSectionAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker', 'cta_text']


@admin.register(NewsletterSubscriber)
class NewsletterSubscriberAdmin(admin.ModelAdmin):
    list_display = ['email', 'subscribed_at']
    search_fields = ['email']
    readonly_fields = ['subscribed_at']


@admin.register(EventHero)
class EventHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'eyebrow', 'show_banner_content', 'season']
    fieldsets = (BANNER_FIELDSET, ("Hero copy", {"fields": ("season", "live_text", "eyebrow", "title", "lead")}))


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
    list_display = ['title', 'tag', 'show_banner_content']
    fieldsets = (BANNER_FIELDSET, ("Hero copy", {"fields": ("tag", "title", "description")}))


@admin.register(ServiceItem)
class ServiceItemAdmin(admin.ModelAdmin):
    list_display = ['title', 'order', 'is_active']
    list_editable = ['order', 'is_active']


@admin.register(AboutHero)
class AboutHeroAdmin(admin.ModelAdmin):
    list_display = ['eyebrow', 'pill', 'title', 'show_banner_content']
    fieldsets = (
        BANNER_FIELDSET,
        ("Hero copy", {"fields": ("eyebrow", "pill", "title", "lead", "btn1_text", "btn1_link", "btn2_text", "btn2_link")}),
    )


@admin.register(AboutMetric)
class AboutMetricAdmin(admin.ModelAdmin):
    list_display = ['value', 'label', 'section', 'order']
    list_editable = ['order']
    list_filter = ['section']


@admin.register(AboutOverviewFootnote)
class AboutOverviewFootnoteAdmin(admin.ModelAdmin):
    list_display = ["text"]


@admin.register(AboutSplitSection)
class AboutSplitSectionAdmin(admin.ModelAdmin):
    list_display = ['kicker', 'title', 'order', 'is_reverse']
    list_editable = ['order', 'is_reverse']


@admin.register(AboutHighlightSection)
class AboutHighlightSectionAdmin(admin.ModelAdmin):
    list_display = ["key", "heading", "order"]
    list_editable = ["order"]
    fields = ("key", "heading", "intro", "image_url", "order")


@admin.register(AboutHighlightCard)
class AboutHighlightCardAdmin(admin.ModelAdmin):
    list_display = ["heading", "section", "order"]
    list_editable = ["order"]
    list_filter = ["section"]
    fields = ("section", "heading", "subheading", "content", "order")


# Office & Space (/clubroom) — club venues + offices sections
@admin.register(ClubroomHero)
class ClubroomHeroAdmin(admin.ModelAdmin):
    list_display = ['title_prefix', 'title_glow', 'show_banner_content', 'pill1', 'pill2']
    fieldsets = (
        BANNER_FIELDSET,
        ("Hero copy", {"fields": ("pill1", "pill2", "title_prefix", "title_glow", "lead", "btn1_text", "btn1_link", "btn2_text", "btn2_link")}),
    )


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


@admin.register(ClubroomCta)
class ClubroomCtaAdmin(admin.ModelAdmin):
    list_display = ['title', 'btn_text']


@admin.register(ClubroomBrandCollabHeader)
class ClubroomBrandCollabHeaderAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker']


@admin.register(ClubroomBrandCollabCard)
class ClubroomBrandCollabCardAdmin(admin.ModelAdmin):
    list_display = ['title', 'order']
    list_editable = ['order']


# Offices — embedded on /clubroom#offices; hero image only on /clubroom/offices/enquire
@admin.register(OfficesHero)
class OfficesHeroAdmin(admin.ModelAdmin):
    list_display = ['banner_image_url']
    fieldsets = (
        (
            "Enquiry page image",
            {
                "fields": ("banner_image_url",),
                "description": "Side image on the office enquiry form. Main Office & Space content is edited under Clubroom / Offices models above.",
            },
        ),
    )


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


# OfficesInventoryHeader / OfficesSuite — NOT on frontend (suites card grid removed; use split sections).
# @admin.register(OfficesInventoryHeader)
# class OfficesInventoryHeaderAdmin(admin.ModelAdmin):
#     list_display = ['title', 'kicker']
#
#
# @admin.register(OfficesSuite)
# class OfficesSuiteAdmin(admin.ModelAdmin):
#     list_display = ['title', 'order']
#     list_editable = ['order']


@admin.register(OfficesCta)
class OfficesCtaAdmin(admin.ModelAdmin):
    list_display = ['title', 'btn_text']


@admin.register(PageBannerSlide)
class PageBannerSlideAdmin(admin.ModelAdmin):
    """Global list — prefer per-page Extra Banner Slides under each page module."""

    list_display = ["page", "order", "alt_text", "image_url"]
    list_filter = ["page"]
    list_editable = ["order"]
    ordering = ["page", "order"]


# Store Page — banner slider by default; hero copy/stats when show_banner_content is checked.
@admin.register(StoreHero)
class StoreHeroAdmin(admin.ModelAdmin):
    list_display = ["title", "tagline", "show_banner_content", "stat1_num", "stat2_num", "stat3_num"]
    fieldsets = (
        (
            BANNER_FIELDSET[0],
            {
                **BANNER_FIELDSET[1],
                "description": BANNER_CONTENT_HELP + " Store defaults to image-only banner on the site.",
            },
        ),
        ("Hero copy", {"fields": ("tagline", "title", "description")}),
        (
            "Stats",
            {
                "fields": (
                    "stat1_num",
                    "stat1_label",
                    "stat2_num",
                    "stat2_label",
                    "stat3_num",
                    "stat3_label",
                )
            },
        ),
    )


# Store brands grid uses name, tagline, category, floor, size, order only.
@admin.register(StoreBrand)
class StoreBrandAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'floor', 'size', 'order']
    list_editable = ['order', 'size']
    search_fields = ['name', 'category', 'floor']
    fields = ('name', 'tagline', 'category', 'floor', 'size', 'order','image_url')
    # NOT on frontend (logos from static manifest; banner slider is separate):
    # image_url, is_featured_slide, slide_description, slide_category


# Food Zone — one hero row for text/stats; extra rows only add more banner images to the slider.
@admin.register(FoodZoneHero)
class FoodZoneHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'tagline', 'show_banner_content', 'stat1_num', 'stat2_num', 'stat3_num']
    fieldsets = (
        (
            BANNER_FIELDSET[0],
            {
                **BANNER_FIELDSET[1],
                "description": (
                    BANNER_CONTENT_HELP
                    + " Use a single hero row for copy and stats. "
                    "Banner image 1–3 on one row, or add Food Zone Page Banner Slides for more. "
                    "If multiple hero rows exist, all their banner images appear in the slider."
                ),
            },
        ),
        ("Hero copy", {"fields": ("tagline", "title", "description", "image_url", "stat1_num", "stat1_label", "stat2_num", "stat2_label", "stat3_num", "stat3_label")}),
    )


@admin.register(FoodZoneRestaurant)
class FoodZoneRestaurantAdmin(admin.ModelAdmin):
    list_display = ['name', 'cuisine', 'category', 'place', 'floor', 'is_open', 'order']
    list_editable = ['order', 'is_open']
    search_fields = ['name', 'cuisine', 'category']


# Fun & Games Page
@admin.register(FunGamesHero)
class FunGamesHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker', 'show_banner_content']
    fieldsets = (
        BANNER_FIELDSET,
        ("Hero copy", {"fields": ("kicker", "title", "lead", "btn1_text", "btn1_link", "btn2_text", "btn2_link")}),
    )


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
    list_display = ['title', 'eyebrow', 'show_banner_content', 'formats']
    fieldsets = (
        BANNER_FIELDSET,
        ("Hero copy", {"fields": ("eyebrow", "title", "lead", "formats", "stat1_num", "stat1_label", "stat2_num", "stat2_label", "stat3_num", "stat3_label")}),
    )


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
    list_display = [
        'name',
        'email',
        'inquiry_type_display',
        'subject',
        'submitted_at',
    ]
    list_filter = [
        ('inquiry_type', admin.ChoicesFieldListFilter),
        ('submitted_at', admin.DateFieldListFilter),
    ]
    date_hierarchy = 'submitted_at'
    ordering = ['-submitted_at']
    search_fields = ['name', 'email', 'phone', 'subject', 'message', 'inquiry_type']
    readonly_fields = [
        'name',
        'email',
        'phone',
        'inquiry_type_display',
        'subject',
        'message',
        'submitted_at',
    ]
    fieldsets = (
        (
            'Submission',
            {
                'fields': (
                    'inquiry_type_display',
                    'submitted_at',
                ),
            },
        ),
        (
            'Contact',
            {
                'fields': (
                    'name',
                    'email',
                    'phone',
                ),
            },
        ),
        (
            'Enquiry',
            {
                'fields': (
                    'subject',
                    'message',
                ),
            },
        ),
    )

    @admin.display(description='Inquiry type', ordering='inquiry_type')
    def inquiry_type_display(self, obj):
        return obj.get_inquiry_type_display()

    def has_add_permission(self, request):
        return False


@admin.register(ContactHero)
class ContactHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'show_banner_content', 'season_text', 'languages_text']
    fieldsets = (
        BANNER_FIELDSET,
        ("Hero copy", {"fields": ("season_text", "languages_text", "eyebrow", "title", "lead", "btn1_text", "btn1_link", "btn2_text", "btn2_link")}),
    )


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


# ContactDepartment — NOT on frontend (Studios section removed from Contact page).
# @admin.register(ContactDepartment)
# class ContactDepartmentAdmin(admin.ModelAdmin):
#     list_display = ['title', 'kicker', 'order', 'cta_text']
#     list_editable = ['order']
#     search_fields = ['title', 'kicker']


@admin.register(ContactBottomCta)
class ContactBottomCtaAdmin(admin.ModelAdmin):
    list_display = ['title', 'kicker', 'btn_text']


@admin.register(PrMediaHero)
class PrMediaHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'show_banner_content', 'eyebrow']
    fieldsets = (
        BANNER_FIELDSET,
        ("Hero copy", {"fields": ("eyebrow", "title", "lead")}),
    )


@admin.register(PrMediaItem)
class PrMediaItemAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'published_label', 'is_featured', 'order']
    list_editable = ['order', 'is_featured']
    list_filter = ['category', 'is_featured']


@admin.register(OffersHero)
class OffersHeroAdmin(admin.ModelAdmin):
    list_display = ['title', 'eyebrow', 'show_banner_content']
    fieldsets = (
        BANNER_FIELDSET,
        ("Hero copy", {"fields": ("eyebrow", "title", "lead")}),
    )


@admin.register(OfferCard)
class OfferCardAdmin(admin.ModelAdmin):
    list_display = ['title', 'order']
    list_editable = ['order']
    fields = ('title', 'description', 'image_url', 'order')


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

