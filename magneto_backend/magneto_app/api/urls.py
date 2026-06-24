from django.urls import path
from .api import (
    HomePageDataAPIView,
    EventsPageDataAPIView,
    ServicesPageDataAPIView,
    AboutPageDataAPIView,
    NewsletterSubscribeAPIView,
    ClubroomPageDataAPIView,
    OfficesPageDataAPIView,
    StorePageDataAPIView,
    FoodZonePageDataAPIView,
    FunGamesPageDataAPIView,
    MoviesPageDataAPIView,
    ContactInquirySubmitAPIView,
    ContactPageDataAPIView,
    PrivacyPolicyAPIView,
    MallMapDataAPIView,
    SiteSettingsAPIView,
    PageSeoAPIView,
    PrMediaPageDataAPIView,
    OffersPageDataAPIView,
)

app_name = 'api'

urlpatterns = [
    path('home-page-data/', HomePageDataAPIView.as_view(), name='home-page-data'),
    path('events-page-data/', EventsPageDataAPIView.as_view(), name='events-page-data'),
    path('services-page-data/', ServicesPageDataAPIView.as_view(), name='services-page-data'),
    path('about-page-data/', AboutPageDataAPIView.as_view(), name='about-page-data'),
    path('clubroom-page-data/', ClubroomPageDataAPIView.as_view(), name='clubroom-page-data'),
    path('offices-page-data/', OfficesPageDataAPIView.as_view(), name='offices-page-data'),
    path('store-page-data/', StorePageDataAPIView.as_view(), name='store-page-data'),
    path('food-zone-page-data/', FoodZonePageDataAPIView.as_view(), name='food-zone-page-data'),
    path('fun-games-page-data/', FunGamesPageDataAPIView.as_view(), name='fun-games-page-data'),
    path('movies-page-data/', MoviesPageDataAPIView.as_view(), name='movies-page-data'),
    path('subscribe/', NewsletterSubscribeAPIView.as_view(), name='subscribe'),
    path('contact-inquiries/', ContactInquirySubmitAPIView.as_view(), name='contact-inquiries'),
    path('contact-page-data/', ContactPageDataAPIView.as_view(), name='contact-page-data'),
    path('site-settings/', SiteSettingsAPIView.as_view(), name='site-settings'),
    path('page-seo-data/<str:page_key>/', PageSeoAPIView.as_view(), name='page-seo-data'),
    path('pr-media-page-data/', PrMediaPageDataAPIView.as_view(), name='pr-media-page-data'),
    path('offers-page-data/', OffersPageDataAPIView.as_view(), name='offers-page-data'),
    path('privacy-policy/', PrivacyPolicyAPIView.as_view(), name='privacy-policy'),
    path('mall-map-data/', MallMapDataAPIView.as_view(), name='mall-map-data'),
]



