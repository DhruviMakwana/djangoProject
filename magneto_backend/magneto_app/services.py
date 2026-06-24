from magneto_app.models import (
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
    EventHero,
    EventHighlight,
    FeaturedEvent,
    UpcomingEvent,
    HomeEventsSection,
    PrMediaHero,
    PrMediaItem,
    OffersHero,
    OfferCard,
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
    ContactHero,
    ContactMarqueeItem,
    ContactStat,
    ContactReachInfo,
    ContactBottomCta,
    PageBannerSlide,
)
from magneto_app.api.serializers import (
    HeroSectionHomeSerializer,
    IconicBoutiqueSectionSerializer,
    IconicBoutiqueBrandSerializer,
    ExtraordinarySectionSerializer,
    ExtraordinaryExperienceSerializer,
    VideoShowcaseSectionSerializer,
    DiningSectionSerializer,
    DiningSpotSerializer,
    NewsletterSectionSerializer,
    NewsletterMarqueeItemSerializer,
    EventHeroSerializer,
    EventHighlightSerializer,
    FeaturedEventSerializer,
    UpcomingEventSerializer,
    HomeEventsSectionSerializer,
    PrMediaHeroSerializer,
    PrMediaItemSerializer,
    OffersHeroSerializer,
    OfferCardSerializer,
    ServiceHeroSerializer,
    ServiceItemSerializer,
    AboutHeroSerializer,
    AboutMetricSerializer,
    AboutOverviewFootnoteSerializer,
    AboutSplitSectionSerializer,
    AboutHighlightSectionSerializer,
    AboutHighlightCardSerializer,
    ClubroomHeroSerializer,
    ClubroomMarqueeItemSerializer,
    ClubroomFeaturedHeaderSerializer,
    ClubroomFeaturedNightSerializer,
    ClubroomCtaSerializer,
    ClubroomBrandCollabHeaderSerializer,
    ClubroomBrandCollabCardSerializer,
    OfficesHeroSerializer,
    OfficesStatSerializer,
    OfficesSplitSectionSerializer,
    OfficesOperationsHeaderSerializer,
    OfficesServiceSerializer,
    OfficesInventoryHeaderSerializer,
    OfficesSuiteSerializer,
    OfficesCtaSerializer,
    StoreHeroSerializer,
    StoreBrandSerializer,
    FoodZoneHeroSerializer,
    FoodZoneRestaurantSerializer,
    FunGamesHeroSerializer,
    FunGamesStatSerializer,
    FunGamesBannerSerializer,
    FunGamesFeatureSerializer,
    FunGamesStorySerializer,
    FunGamesPassSerializer,
    FunGamesCtaSerializer,
    MovieHeroSerializer,
    MovieExperienceSerializer,
    MovieSerializer,
    MovieCategorySectionSerializer,
    MovieMarqueeSerializer,
    MovieCtaSerializer,
    ContactHeroSerializer,
    ContactMarqueeItemSerializer,
    ContactStatSerializer,
    ContactReachInfoSerializer,
    ContactBottomCtaSerializer,
    PageBannerSlideSerializer,
)
from magneto_app.site_defaults import (
    build_reach_info_payload,
    build_site_settings,
    ensure_contact_reach_info,
)


def _banner_slides_for(page_key, request):
    slides = PageBannerSlide.objects.filter(page=page_key).order_by("order", "id")
    context = {"request": request}
    return PageBannerSlideSerializer(slides, many=True, context=context).data


def _absolute_upload_url(request, file_field):
    if not file_field:
        return None
    if request:
        return request.build_absolute_uri(file_field.url)
    return file_field.url


FOOD_ZONE_HERO_BANNER_FIELDS = (
    "banner_image_url",
    "banner_image_2_url",
    "banner_image_3_url",
)


def _pick_food_zone_hero(heroes):
    """One hero row drives copy/stats; prefer the row with banner content enabled."""
    if not heroes:
        return None
    for hero in reversed(heroes):
        if hero.show_banner_content:
            return hero
    for hero in reversed(heroes):
        if (hero.title or "").strip() or (hero.tagline or "").strip():
            return hero
    return heroes[-1]


def _food_zone_extra_banner_slides(heroes, request, existing_slides):
    """Merge banner images from every Food Zone hero row (admin sometimes has duplicates)."""
    seen = set()
    for slide in existing_slides:
        url = slide.get("img_url") or slide.get("image_url")
        if url:
            seen.add(url.split("?")[0])

    extra = []
    for hero in heroes:
        for field_name in FOOD_ZONE_HERO_BANNER_FIELDS:
            file_field = getattr(hero, field_name, None)
            url = _absolute_upload_url(request, file_field)
            if not url:
                continue
            key = url.split("?")[0]
            if key in seen:
                continue
            seen.add(key)
            extra.append(
                {
                    "id": f"food-zone-hero-{hero.pk}-{field_name}",
                    "img_url": url,
                    "image_url": url,
                    "alt_text": hero.tagline or hero.title or "Food Zone at Avinash Magneto The Mall",
                    "order": len(existing_slides) + len(extra),
                }
            )
    return existing_slides + extra


def get_home_page_data(request):
    hero_section = HeroSectionHome.objects.first()
    iconic_section = IconicBoutiqueSection.objects.first()
    iconic_brands = IconicBoutiqueBrand.objects.all()
    extraordinary_section = ExtraordinarySection.objects.first()
    extraordinary_experiences = ExtraordinaryExperience.objects.all()
    video_showcase = VideoShowcaseSection.objects.first()
    dining_section = DiningSection.objects.first()
    dining_spots = DiningSpot.objects.all()
    newsletter_section = NewsletterSection.objects.first()
    newsletter_marquee = NewsletterMarqueeItem.objects.all()
    upcoming_events = UpcomingEvent.objects.all()[:5]
    events_section = HomeEventsSection.objects.first()

    context = {'request': request}

    return {
        "hero_section": HeroSectionHomeSerializer(hero_section, context=context).data if hero_section else None,
        "iconic_boutiques_section": IconicBoutiqueSectionSerializer(iconic_section, context=context).data if iconic_section else None,
        "iconic_boutique_brands": IconicBoutiqueBrandSerializer(iconic_brands, many=True, context=context).data,
        "extraordinary_section": ExtraordinarySectionSerializer(extraordinary_section, context=context).data if extraordinary_section else None,
        "extraordinary_experiences": ExtraordinaryExperienceSerializer(extraordinary_experiences, many=True, context=context).data,
        "video_showcase_section": VideoShowcaseSectionSerializer(video_showcase, context=context).data if video_showcase else None,
        "dining_section": DiningSectionSerializer(dining_section, context=context).data if dining_section else None,
        "dining_spots": DiningSpotSerializer(dining_spots, many=True, context=context).data,
        "newsletter_section": NewsletterSectionSerializer(newsletter_section, context=context).data if newsletter_section else None,
        "newsletter_marquee_items": NewsletterMarqueeItemSerializer(newsletter_marquee, many=True, context=context).data,
        "upcoming_events": UpcomingEventSerializer(upcoming_events, many=True, context=context).data,
        "events_section": HomeEventsSectionSerializer(events_section, context=context).data if events_section else None,
    }


def get_pr_media_page_data(request):
    hero = PrMediaHero.objects.first()
    items = PrMediaItem.objects.all()
    context = {"request": request}
    return {
        "hero": PrMediaHeroSerializer(hero, context=context).data if hero else None,
        "banner_slides": _banner_slides_for("pr_media", request),
        "items": PrMediaItemSerializer(items, many=True, context=context).data,
    }


def get_events_page_data(request):
    hero = EventHero.objects.first()
    highlights = EventHighlight.objects.all()
    featured = FeaturedEvent.objects.all()
    upcoming = UpcomingEvent.objects.all()

    context = {'request': request}

    return {
        "hero": EventHeroSerializer(hero, context=context).data if hero else None,
        "banner_slides": _banner_slides_for("events", request),
        "highlights": EventHighlightSerializer(highlights, many=True, context=context).data,
        "featured": FeaturedEventSerializer(featured, many=True, context=context).data,
        "upcoming": UpcomingEventSerializer(upcoming, many=True, context=context).data,
    }


def get_services_page_data(request):
    hero = ServiceHero.objects.first()
    services = ServiceItem.objects.filter(is_active=True).order_by('order', 'id')

    context = {'request': request}

    return {
        "hero": ServiceHeroSerializer(hero, context=context).data if hero else None,
        "banner_slides": _banner_slides_for("services", request),
        "services": ServiceItemSerializer(services, many=True, context=context).data,
    }


def get_about_page_data(request):
    hero = AboutHero.objects.first()
    metrics = AboutMetric.objects.all()
    footnote = AboutOverviewFootnote.objects.first()
    splits = AboutSplitSection.objects.all()
    highlight_sections = AboutHighlightSection.objects.all().order_by("order", "id")

    context = {'request': request}

    return {
        "hero": AboutHeroSerializer(hero, context=context).data if hero else None,
        "banner_slides": _banner_slides_for("about", request),
        "overview_footnote": AboutOverviewFootnoteSerializer(footnote, context=context).data if footnote else None,
        "overview_metrics": AboutMetricSerializer(
            metrics.filter(section="mall_overview"), many=True, context=context
        ).data,
        "excellence_metrics": AboutMetricSerializer(
            metrics.filter(section="excellence"), many=True, context=context
        ).data,
        "splits": AboutSplitSectionSerializer(splits, many=True, context=context).data,
        "highlight_sections": AboutHighlightSectionSerializer(
            highlight_sections, many=True, context=context
        ).data,
    }


def get_offers_page_data(request):
    hero = OffersHero.objects.first()
    cards = OfferCard.objects.all()
    context = {"request": request}
    return {
        "hero": OffersHeroSerializer(hero, context=context).data if hero else None,
        "banner_slides": _banner_slides_for("offers", request),
        "cards": OfferCardSerializer(cards, many=True, context=context).data,
    }


def get_clubroom_page_data(request):
    hero = ClubroomHero.objects.first()
    marquee = ClubroomMarqueeItem.objects.all()
    featured_header = ClubroomFeaturedHeader.objects.first()
    featured_nights = ClubroomFeaturedNight.objects.all()
    brand_collab_header = ClubroomBrandCollabHeader.objects.first()
    brand_collab_cards = ClubroomBrandCollabCard.objects.all()
    cta = ClubroomCta.objects.first()

    context = {'request': request}

    return {
        "hero": ClubroomHeroSerializer(hero, context=context).data if hero else None,
        "banner_slides": _banner_slides_for("clubroom", request),
        "marquee_items": ClubroomMarqueeItemSerializer(marquee, many=True, context=context).data,
        "featured_header": ClubroomFeaturedHeaderSerializer(featured_header, context=context).data if featured_header else None,
        "featured_nights": ClubroomFeaturedNightSerializer(featured_nights, many=True, context=context).data,
        "brand_collab_header": ClubroomBrandCollabHeaderSerializer(brand_collab_header, context=context).data if brand_collab_header else None,
        "brand_collab_cards": ClubroomBrandCollabCardSerializer(brand_collab_cards, many=True, context=context).data,
        "cta": ClubroomCtaSerializer(cta, context=context).data if cta else None,
    }


def get_offices_page_data(request):
    hero = OfficesHero.objects.first()
    stats = OfficesStat.objects.all()
    splits = OfficesSplitSection.objects.all()
    operations_header = OfficesOperationsHeader.objects.first()
    services = OfficesService.objects.all()
    inventory_header = OfficesInventoryHeader.objects.first()
    suites = OfficesSuite.objects.all()
    cta = OfficesCta.objects.first()

    context = {'request': request}

    return {
        "hero": OfficesHeroSerializer(hero, context=context).data if hero else None,
        "banner_slides": _banner_slides_for("offices", request),
        "stats": OfficesStatSerializer(stats, many=True, context=context).data,
        "splits": OfficesSplitSectionSerializer(splits, many=True, context=context).data,
        "operations_header": OfficesOperationsHeaderSerializer(operations_header, context=context).data if operations_header else None,
        "services": OfficesServiceSerializer(services, many=True, context=context).data,
        "inventory_header": OfficesInventoryHeaderSerializer(inventory_header, context=context).data if inventory_header else None,
        "suites": OfficesSuiteSerializer(suites, many=True, context=context).data,
        "cta": OfficesCtaSerializer(cta, context=context).data if cta else None,
    }


def get_store_page_data(request):
    hero = StoreHero.objects.first()
    brands = StoreBrand.objects.all().order_by("name", "id")

    context = {'request': request}

    return {
        "hero": StoreHeroSerializer(hero, context=context).data if hero else None,
        "banner_slides": _banner_slides_for("store", request),
        "brands": StoreBrandSerializer(brands, many=True, context=context).data,
    }


def get_food_zone_page_data(request):
    heroes = list(FoodZoneHero.objects.order_by("id"))
    hero = _pick_food_zone_hero(heroes)
    restaurants = FoodZoneRestaurant.objects.all().order_by("name", "id")

    context = {"request": request}
    banner_slides = _food_zone_extra_banner_slides(
        heroes,
        request,
        _banner_slides_for("food_zone", request),
    )

    return {
        "hero": FoodZoneHeroSerializer(hero, context=context).data if hero else None,
        "banner_slides": banner_slides,
        "restaurants": FoodZoneRestaurantSerializer(restaurants, many=True, context=context).data,
    }


def get_fun_games_page_data(request):
    hero = FunGamesHero.objects.first()
    stats = FunGamesStat.objects.all()
    banner = FunGamesBanner.objects.first()
    features = FunGamesFeature.objects.all()
    story = FunGamesStory.objects.first()
    passes = FunGamesPass.objects.all()
    cta = FunGamesCta.objects.first()

    context = {'request': request}

    return {
        "hero": FunGamesHeroSerializer(hero, context=context).data if hero else None,
        "banner_slides": _banner_slides_for("fun_games", request),
        "stats": FunGamesStatSerializer(stats, many=True, context=context).data,
        "banner": FunGamesBannerSerializer(banner, context=context).data if banner else None,
        "features": FunGamesFeatureSerializer(features, many=True, context=context).data,
        "story": FunGamesStorySerializer(story, context=context).data if story else None,
        "passes": FunGamesPassSerializer(passes, many=True, context=context).data,
        "cta": FunGamesCtaSerializer(cta, context=context).data if cta else None,
    }


def get_movies_page_data(request):
    hero = MovieHero.objects.first()
    experiences = MovieExperience.objects.all()
    movies = Movie.objects.all()
    category_sections = MovieCategorySection.objects.all()
    marquee = MovieMarquee.objects.first()
    cta = MovieCta.objects.first()

    context = {'request': request}

    return {
        "hero": MovieHeroSerializer(hero, context=context).data if hero else None,
        "banner_slides": _banner_slides_for("movies", request),
        "experiences": MovieExperienceSerializer(experiences, many=True, context=context).data,
        "movies": MovieSerializer(movies, many=True, context=context).data,
        "category_sections": MovieCategorySectionSerializer(category_sections, many=True, context=context).data,
        "marquee": MovieMarqueeSerializer(marquee, context=context).data if marquee else None,
        "cta": MovieCtaSerializer(cta, context=context).data if cta else None,
    }


def get_site_settings(request):
    """Global footer/contact settings (CMS with official Raipur defaults)."""
    reach = ensure_contact_reach_info()
    return build_site_settings(reach)

def get_page_seo(page_key):
    from magneto_app.page_seo import PageSeo
    from magneto_app.api.serializers import PageSeoSerializer

    row = PageSeo.objects.filter(page=page_key).first()
    if not row:
        return None
    return PageSeoSerializer(row).data


def get_contact_page_data(request):
    hero = ContactHero.objects.first()
    marquee = ContactMarqueeItem.objects.all()
    stats = ContactStat.objects.all()
    reach_info = ensure_contact_reach_info()
    bottom_cta = ContactBottomCta.objects.first()

    context = {'request': request}

    return {
        "hero": ContactHeroSerializer(hero, context=context).data if hero else None,
        "banner_slides": _banner_slides_for("contact", request),
        "marquee": ContactMarqueeItemSerializer(marquee, many=True, context=context).data,
        "stats": ContactStatSerializer(stats, many=True, context=context).data,
        "reach_info": build_reach_info_payload(reach_info),
        "bottom_cta": ContactBottomCtaSerializer(bottom_cta, context=context).data if bottom_cta else None,
    }




