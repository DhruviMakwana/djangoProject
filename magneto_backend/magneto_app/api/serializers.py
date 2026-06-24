from rest_framework import serializers
from magneto_app.models import (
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
    PrMediaHero,
    PrMediaItem,
    OffersHero,
    OfferCard,
    PageBannerSlide,
    PageSeo,
)


def _get_svg_or_url(obj_field, context):
    if obj_field:
        name = (obj_field.name or "").strip()
        if name.startswith("http://") or name.startswith("https://"):
            return name
        if obj_field.name.lower().endswith('.svg'):
            try:
                with open(obj_field.path, 'r', encoding='utf-8') as f:
                    return f.read()
            except Exception:
                pass
        request = context.get('request')
        if request:
            return request.build_absolute_uri(obj_field.url)
        return obj_field.url
    return None


class HeroSectionHomeSerializer(serializers.ModelSerializer):
    class Meta:
        model = HeroSectionHome
        fields = '__all__'


class IconicBoutiqueSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = IconicBoutiqueSection
        fields = '__all__'


class IconicBoutiqueBrandSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = IconicBoutiqueBrand
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class ExtraordinarySectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExtraordinarySection
        fields = '__all__'


class ExtraordinaryExperienceSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = ExtraordinaryExperience
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class VideoShowcaseSectionSerializer(serializers.ModelSerializer):
    pills_list = serializers.SerializerMethodField()

    class Meta:
        model = VideoShowcaseSection
        fields = '__all__'

    def get_pills_list(self, obj):
        if obj.pills:
            return [p.strip() for p in obj.pills.split(',') if p.strip()]
        return []


class DiningSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = DiningSection
        fields = '__all__'


class DiningSpotSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = DiningSpot
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class NewsletterSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSection
        fields = '__all__'


class NewsletterMarqueeItemSerializer(serializers.ModelSerializer):
    icon = serializers.SerializerMethodField()

    class Meta:
        model = NewsletterMarqueeItem
        fields = '__all__'

    def get_icon(self, obj):
        return _get_svg_or_url(obj.icon, self.context)


class NewsletterSubscriberSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSubscriber
        fields = ['email', 'subscribed_at']


class HomeEventsSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomeEventsSection
        fields = "__all__"


class EventHeroSerializer(serializers.ModelSerializer):
    class Meta:
        model = EventHero
        fields = '__all__'


class EventHighlightSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = EventHighlight
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class FeaturedEventSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()
    day = serializers.SerializerMethodField()
    month = serializers.SerializerMethodField()
    year = serializers.SerializerMethodField()

    class Meta:
        model = FeaturedEvent
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None

    def get_day(self, obj):
        if obj.event_date:
            return f"{obj.event_date.day:02d}"
        return ""

    def get_month(self, obj):
        if obj.event_date:
            return obj.event_date.strftime("%b")
        return ""

    def get_year(self, obj):
        if obj.event_date:
            return str(obj.event_date.year)
        return ""


class UpcomingEventSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()
    day = serializers.SerializerMethodField()
    month = serializers.SerializerMethodField()
    year = serializers.SerializerMethodField()

    class Meta:
        model = UpcomingEvent
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None

    def get_day(self, obj):
        if obj.event_date:
            return f"{obj.event_date.day:02d}"
        return ""

    def get_month(self, obj):
        if obj.event_date:
            return obj.event_date.strftime("%b")
        return ""

    def get_year(self, obj):
        if obj.event_date:
            return str(obj.event_date.year)
        return ""


class ServiceHeroSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceHero
        fields = '__all__'


class ServiceItemSerializer(serializers.ModelSerializer):
    icon = serializers.SerializerMethodField()

    class Meta:
        model = ServiceItem
        fields = '__all__'

    def get_icon(self, obj):
        return _get_svg_or_url(obj.icon, self.context)


class AboutHeroSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutHero
        fields = '__all__'


class AboutMetricSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutMetric
        fields = '__all__'


class AboutOverviewFootnoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutOverviewFootnote
        fields = "__all__"


class AboutSplitSectionSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = AboutSplitSection
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class AboutHighlightCardSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutHighlightCard
        fields = "__all__"


class AboutHighlightSectionSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()
    cards = serializers.SerializerMethodField()

    class Meta:
        model = AboutHighlightSection
        fields = "__all__"

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get("request")
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None

    def get_cards(self, obj):
        cards = AboutHighlightCard.objects.filter(section=obj.key).order_by("order", "id")
        return AboutHighlightCardSerializer(cards, many=True, context=self.context).data


# Clubroom Page Serializers
class ClubroomHeroSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClubroomHero
        fields = '__all__'


class ClubroomMarqueeItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClubroomMarqueeItem
        fields = '__all__'


class ClubroomFeaturedHeaderSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClubroomFeaturedHeader
        fields = '__all__'


class ClubroomFeaturedNightSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = ClubroomFeaturedNight
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class ClubroomCtaSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClubroomCta
        fields = '__all__'


class ClubroomBrandCollabHeaderSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClubroomBrandCollabHeader
        fields = "__all__"


class ClubroomBrandCollabCardSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = ClubroomBrandCollabCard
        fields = "__all__"

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get("request")
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


# Offices Page Serializers
class OfficesHeroSerializer(serializers.ModelSerializer):
    class Meta:
        model = OfficesHero
        fields = '__all__'


class OfficesStatSerializer(serializers.ModelSerializer):
    class Meta:
        model = OfficesStat
        fields = '__all__'


class OfficesSplitSectionSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = OfficesSplitSection
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class OfficesOperationsHeaderSerializer(serializers.ModelSerializer):
    class Meta:
        model = OfficesOperationsHeader
        fields = '__all__'


class OfficesServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = OfficesService
        fields = '__all__'


class OfficesInventoryHeaderSerializer(serializers.ModelSerializer):
    class Meta:
        model = OfficesInventoryHeader
        fields = '__all__'


class OfficesSuiteSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = OfficesSuite
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class OfficesCtaSerializer(serializers.ModelSerializer):
    class Meta:
        model = OfficesCta
        fields = '__all__'


# Store Page Serializers
class StoreHeroSerializer(serializers.ModelSerializer):
    class Meta:
        model = StoreHero
        fields = '__all__'


class PageBannerSlideSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = PageBannerSlide
        fields = "__all__"

    def get_img_url(self, obj):
        if not obj.image_url:
            return None
        request = self.context.get("request")
        if request:
            return request.build_absolute_uri(obj.image_url.url)
        return obj.image_url.url


class StoreBrandSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = StoreBrand
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


# Food Zone Page Serializers
class FoodZoneHeroSerializer(serializers.ModelSerializer):
    class Meta:
        model = FoodZoneHero
        fields = '__all__'


class FoodZoneRestaurantSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = FoodZoneRestaurant
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


# Fun & Games Page Serializers
class FunGamesHeroSerializer(serializers.ModelSerializer):
    banner_img_url = serializers.SerializerMethodField()

    class Meta:
        model = FunGamesHero
        fields = "__all__"

    def get_banner_img_url(self, obj):
        if not obj.banner_image_url:
            return None
        request = self.context.get("request")
        if request:
            return request.build_absolute_uri(obj.banner_image_url.url)
        return obj.banner_image_url.url


class FunGamesStatSerializer(serializers.ModelSerializer):
    class Meta:
        model = FunGamesStat
        fields = '__all__'


class FunGamesBannerSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = FunGamesBanner
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class FunGamesFeatureSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = FunGamesFeature
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class FunGamesStorySerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = FunGamesStory
        fields = '__all__'

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class FunGamesPassSerializer(serializers.ModelSerializer):
    class Meta:
        model = FunGamesPass
        fields = '__all__'


class FunGamesCtaSerializer(serializers.ModelSerializer):
    class Meta:
        model = FunGamesCta
        fields = '__all__'


# Movies Page Serializers
class MovieHeroSerializer(serializers.ModelSerializer):
    formats_list = serializers.SerializerMethodField()
    banner_image_url = serializers.SerializerMethodField()

    class Meta:
        model = MovieHero
        fields = '__all__'

    def get_formats_list(self, obj):
        if obj.formats:
            return [f.strip() for f in obj.formats.split(',') if f.strip()]
        return []

    def get_banner_image_url(self, obj):
        if not obj.banner_image_url:
            return None
        request = self.context.get('request')
        if request:
            return request.build_absolute_uri(obj.banner_image_url.url)
        return obj.banner_image_url.url


class MovieExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = MovieExperience
        fields = '__all__'


class MovieSerializer(serializers.ModelSerializer):
    poster = serializers.SerializerMethodField()
    times_list = serializers.SerializerMethodField()

    class Meta:
        model = Movie
        fields = '__all__'

    def get_poster(self, obj):
        if obj.poster_url:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.poster_url.url)
            return obj.poster_url.url
        return None

    def get_times_list(self, obj):
        if obj.times:
            return [t.strip() for t in obj.times.split(',') if t.strip()]
        return []


class MovieCategorySectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = MovieCategorySection
        fields = '__all__'


class MovieMarqueeSerializer(serializers.ModelSerializer):
    class Meta:
        model = MovieMarquee
        fields = '__all__'


class MovieCtaSerializer(serializers.ModelSerializer):
    class Meta:
        model = MovieCta
        fields = '__all__'


class ContactInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactInquiry
        fields = [
            "id",
            "name",
            "email",
            "phone",
            "subject",
            "inquiry_type",
            "message",
            "submitted_at",
        ]
        read_only_fields = ["id", "submitted_at"]


class ContactHeroSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactHero
        fields = '__all__'


class ContactMarqueeItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMarqueeItem
        fields = '__all__'


class ContactStatSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactStat
        fields = '__all__'


class ContactReachInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactReachInfo
        fields = '__all__'


class ContactDepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactDepartment
        fields = '__all__'


class ContactBottomCtaSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactBottomCta
        fields = '__all__'


class PrivacyPolicySerializer(serializers.ModelSerializer):
    class Meta:
        model = PrivacyPolicy
        fields = '__all__'





class PrMediaHeroSerializer(serializers.ModelSerializer):
    class Meta:
        model = PrMediaHero
        fields = "__all__"


class PrMediaItemSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = PrMediaItem
        fields = "__all__"

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get("request")
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class OffersHeroSerializer(serializers.ModelSerializer):
    banner_image_url = serializers.SerializerMethodField()

    class Meta:
        model = OffersHero
        fields = "__all__"

    def get_banner_image_url(self, obj):
        if not obj.banner_image_url:
            return None
        request = self.context.get("request")
        if request:
            return request.build_absolute_uri(obj.banner_image_url.url)
        return obj.banner_image_url.url


class OfferCardSerializer(serializers.ModelSerializer):
    img_url = serializers.SerializerMethodField()

    class Meta:
        model = OfferCard
        fields = "__all__"

    def get_img_url(self, obj):
        if obj.image_url:
            request = self.context.get("request")
            if request:
                return request.build_absolute_uri(obj.image_url.url)
            return obj.image_url.url
        return None


class MallMapStoreSerializer(serializers.ModelSerializer):
    class Meta:
        model = MallMapStore
        fields = '__all__'


class PageSeoSerializer(serializers.ModelSerializer):
    keywords = serializers.SerializerMethodField()

    class Meta:
        model = PageSeo
        fields = ["page", "meta_title", "meta_description", "keywords"]

    def get_keywords(self, obj):
        raw = (obj.meta_keywords or "").strip()
        if not raw:
            return []
        return [part.strip() for part in raw.split(",") if part.strip()]
