"""Register per-page extra banner slide proxy models in Django admin."""

from django.contrib import admin

from .page_banner_proxies import PAGE_BANNER_PROXY_MODELS


def _register_page_banner_admin(model, page_key):
    @admin.register(model)
    class PageBannerProxyAdmin(admin.ModelAdmin):
        list_display = ["order", "alt_text", "image_url"]
        list_display_links = ["alt_text"]
        list_editable = ["order"]
        fields = ("image_url", "alt_text", "order")
        ordering = ["order", "id"]

        def get_queryset(self, request):
            return super().get_queryset(request).filter(page=page_key)

        def save_model(self, request, obj, form, change):
            obj.page = page_key
            super().save_model(request, obj, form, change)

    return PageBannerProxyAdmin


for page_key, proxy_model in PAGE_BANNER_PROXY_MODELS:
    _register_page_banner_admin(proxy_model, page_key)
