"""Register per-page SEO proxy models in Django admin."""

from django.contrib import admin

from .page_seo import PAGE_SEO_PROXY_MODELS


def _register_page_seo_admin(model, page_key):
    @admin.register(model)
    class PageSeoProxyAdmin(admin.ModelAdmin):
        list_display = ["meta_title", "meta_description_preview"]
        fields = ("meta_title", "meta_description", "meta_keywords")
        readonly_fields = ()

        def meta_description_preview(self, obj):
            text = (obj.meta_description or "").strip()
            if len(text) <= 80:
                return text
            return f"{text[:77]}..."

        meta_description_preview.short_description = "Description"

        def get_queryset(self, request):
            return super().get_queryset(request).filter(page=page_key)

        def save_model(self, request, obj, form, change):
            obj.page = page_key
            super().save_model(request, obj, form, change)

        def has_add_permission(self, request):
            if not super().has_add_permission(request):
                return False
            return not model.objects.filter(page=page_key).exists()

        def has_delete_permission(self, request, obj=None):
            return False

    return PageSeoProxyAdmin


for page_key, proxy_model in PAGE_SEO_PROXY_MODELS:
    _register_page_seo_admin(proxy_model, page_key)
