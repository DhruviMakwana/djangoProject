from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from magneto_app.services import (
    get_home_page_data,
    get_events_page_data,
    get_services_page_data,
    get_about_page_data,
    get_clubroom_page_data,
    get_offices_page_data,
    get_store_page_data,
    get_food_zone_page_data,
    get_fun_games_page_data,
    get_movies_page_data,
    get_contact_page_data,
    get_site_settings,
    get_pr_media_page_data,
    get_offers_page_data,
    get_page_seo,
)
from magneto_app.api.serializers import (
    NewsletterSubscriberSerializer,
    ContactInquirySerializer,
    PrivacyPolicySerializer,
    MallMapStoreSerializer
)
from magneto_app.models import PrivacyPolicy, MallMapStore, FloorPlan
from magneto_app.emails.inquiry_emails import (
    send_inquiry_staff_notification,
    send_inquiry_thank_you_email,
)


class HomePageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_home_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class EventsPageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_events_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class ServicesPageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_services_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class AboutPageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_about_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class NewsletterSubscribeAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = NewsletterSubscriberSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Thank you for subscribing!"},
                status=status.HTTP_201_CREATED
            )
        # If email already exists, return friendly message
        if "email" in serializer.errors and any("already exists" in str(err) for err in serializer.errors["email"]):
            return Response(
                {"message": "You are already subscribed. Thank you!"},
                status=status.HTTP_200_OK
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ClubroomPageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_clubroom_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class OfficesPageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_offices_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class StorePageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_store_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class FoodZonePageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_food_zone_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class FunGamesPageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_fun_games_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class MoviesPageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_movies_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class ContactInquirySubmitAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = ContactInquirySerializer(data=request.data)
        if serializer.is_valid():
            inquiry = serializer.save()
            email_sent = send_inquiry_thank_you_email(inquiry)
            send_inquiry_staff_notification(inquiry)
            message = (
                "Thank you for reaching out! Your inquiry has been submitted. "
                "A confirmation email has been sent to your inbox."
                if email_sent
                else "Thank you for reaching out! Your inquiry has been submitted."
            )
            return Response(
                {"message": message, "email_sent": email_sent},
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ContactPageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_contact_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class PrMediaPageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_pr_media_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class OffersPageDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_offers_page_data(request)
        return Response(data, status=status.HTTP_200_OK)


class SiteSettingsAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        data = get_site_settings(request)
        return Response(data, status=status.HTTP_200_OK)


class PageSeoAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, page_key, *args, **kwargs):
        data = get_page_seo(page_key)
        if data is None:
            return Response(None, status=status.HTTP_200_OK)
        return Response(data, status=status.HTTP_200_OK)


class PrivacyPolicyAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        policy = PrivacyPolicy.objects.first()
        if not policy:
            policy = PrivacyPolicy.objects.create(
                title="Privacy Policy",
                description="<p>Welcome to Avinash Magneto Mall's Privacy Policy. Your privacy is important to us. This page will hold the dynamic content.</p>"
            )
        serializer = PrivacyPolicySerializer(policy, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)


class MallMapDataAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, *args, **kwargs):
        stores = MallMapStore.objects.all().order_by('floor_id', 'block_index')
        serializer = MallMapStoreSerializer(stores, many=True, context={'request': request})
        
        floor_plans = FloorPlan.objects.all()
        plans_data = {}
        for plan in floor_plans:
            if plan.image:
                plans_data[plan.floor_id] = request.build_absolute_uri(plan.image.url)
                
        return Response({
            "stores": serializer.data,
            "floor_plans": plans_data
        }, status=status.HTTP_200_OK)







