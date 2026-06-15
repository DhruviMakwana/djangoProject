"""Model signals for magneto_app."""

from django.db.models import FileField, ImageField
from django.db.models.signals import pre_save
from django.dispatch import receiver

from .image_compression import compress_uploaded_file, field_has_new_upload


def _iter_upload_fields(model):
    for field in model._meta.concrete_fields:
        if isinstance(field, (FileField, ImageField)):
            yield field


@receiver(pre_save)
def compress_model_image_uploads(sender, instance, **kwargs):
    """
    Compress raster images when saved through Django admin (or any save with a
    new upload). Runs before the file is written to storage.
    """
    if sender._meta.app_label != "magneto_app":
        return

    if not any(True for _ in _iter_upload_fields(sender)):
        return

    for field in _iter_upload_fields(sender):
        field_file = getattr(instance, field.name)
        if not field_has_new_upload(field_file):
            continue

        compressed = compress_uploaded_file(field_file.file)
        if compressed is None:
            continue

        setattr(instance, field.name, compressed)
