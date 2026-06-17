"""Lossless-feeling compression for admin image uploads."""

from __future__ import annotations

import io
import logging
import os
from pathlib import Path

from django.core.files.base import ContentFile
from django.core.files.uploadedfile import UploadedFile
from PIL import Image, ImageOps

logger = logging.getLogger(__name__)

# High visual quality — only trims file size from bloated camera/exports.
JPEG_QUALITY = 93
WEBP_QUALITY = 93
PNG_COMPRESS_LEVEL = 6
MAX_EDGE_PX = 3840
MIN_FILE_BYTES = 200 * 1024  # skip small icons/thumbnails

SKIP_EXTENSIONS = {
    ".svg",
    ".gif",
    ".pdf",
    ".ico",
    ".webp",  # already efficient; re-encoding can soften detail
    ".json",
    ".xml",
    ".txt",
    ".mp4",
    ".webm",
}

RASTER_EXTENSIONS = {
    ".jpg",
    ".jpeg",
    ".png",
    ".bmp",
    ".tif",
    ".tiff",
}


def _extension(name: str) -> str:
    return Path(name or "").suffix.lower()


def _should_skip(name: str) -> bool:
    ext = _extension(name)
    if not ext:
        return True
    if ext in SKIP_EXTENSIONS:
        return True
    return ext not in RASTER_EXTENSIONS


def _resize_if_needed(image: Image.Image) -> Image.Image:
    width, height = image.size
    longest = max(width, height)
    if longest <= MAX_EDGE_PX:
        return image

    scale = MAX_EDGE_PX / float(longest)
    new_size = (max(1, int(width * scale)), max(1, int(height * scale)))
    resample = getattr(Image, "Resampling", Image).LANCZOS
    return image.resize(new_size, resample=resample)


def _save_image(image: Image.Image, ext: str) -> bytes | None:
    buffer = io.BytesIO()

    if ext in {".jpg", ".jpeg"}:
        if image.mode not in ("RGB", "L"):
            image = image.convert("RGB")
        image.save(
            buffer,
            format="JPEG",
            quality=JPEG_QUALITY,
            optimize=True,
            progressive=True,
            subsampling=0,
        )
    elif ext == ".png":
        if image.mode not in ("RGB", "RGBA", "L", "LA"):
            image = image.convert("RGBA" if "A" in image.mode else "RGB")
        image.save(
            buffer,
            format="PNG",
            optimize=True,
            compress_level=PNG_COMPRESS_LEVEL,
        )
    elif ext == ".webp":
        image.save(
            buffer,
            format="WEBP",
            quality=WEBP_QUALITY,
            method=6,
        )
    elif ext in {".bmp", ".tif", ".tiff"}:
        if image.mode not in ("RGB", "L"):
            image = image.convert("RGB")
        image.save(
            buffer,
            format="JPEG",
            quality=JPEG_QUALITY,
            optimize=True,
            progressive=True,
            subsampling=0,
        )
    else:
        return None

    return buffer.getvalue()


def compress_image_bytes(name: str, original_bytes: bytes) -> ContentFile | None:
    """
    Compress raster image bytes.

    Returns a replacement ContentFile when compression helps, otherwise None.
    """
    if _should_skip(name):
        return None

    if not original_bytes:
        return None

    if len(original_bytes) < MIN_FILE_BYTES:
        return None

    ext = _extension(name)

    try:
        with Image.open(io.BytesIO(original_bytes)) as image:
            image = ImageOps.exif_transpose(image)
            longest_edge = max(image.size)
            needs_resize = longest_edge > MAX_EDGE_PX
            needs_compress = len(original_bytes) >= MIN_FILE_BYTES

            if not needs_resize and not needs_compress:
                return None

            image = _resize_if_needed(image)
            compressed_bytes = _save_image(image, ext)
    except Exception as exc:
        logger.info("Skipping compression for %s (not a raster image): %s", name, exc)
        return None

    if not compressed_bytes:
        return None

    original_size = len(original_bytes)
    compressed_size = len(compressed_bytes)

    if compressed_size >= original_size * 0.97:
        return None

    output_name = name
    if ext not in {".jpg", ".jpeg", ".png", ".webp"} and _extension(output_name) in {
        ".bmp",
        ".tif",
        ".tiff",
    }:
        output_name = f"{Path(name).stem}.jpg"

    logger.info(
        "Compressed %s: %s -> %s bytes (%.1f%% smaller)",
        name,
        original_size,
        compressed_size,
        100 * (1 - compressed_size / original_size),
    )
    return ContentFile(compressed_bytes, name=os.path.basename(output_name))


def compress_uploaded_file(uploaded_file) -> ContentFile | None:
    """
    Compress a newly uploaded raster image.

    Returns a replacement ContentFile when compression helps, otherwise None
    so the original upload is kept unchanged.
    """
    name = getattr(uploaded_file, "name", "") or ""

    try:
        uploaded_file.seek(0)
        original_bytes = uploaded_file.read()
        uploaded_file.seek(0)
    except (OSError, ValueError) as exc:
        logger.warning("Could not read upload %s: %s", name, exc)
        return None

    return compress_image_bytes(name, original_bytes)


def compress_stored_file(field_file) -> ContentFile | None:
    """Compress an image already saved on the model field."""
    if not field_file:
        return None

    try:
        name = field_file.name
    except (ValueError, AttributeError):
        return None

    if not name:
        return None

    storage = field_file.storage
    if not storage.exists(name):
        return None

    try:
        with field_file.open("rb") as handle:
            original_bytes = handle.read()
    except OSError as exc:
        logger.warning("Could not read stored file %s: %s", name, exc)
        return None

    return compress_image_bytes(name, original_bytes)


def iter_upload_fields(model):
    from django.db.models import FileField, ImageField

    for field in model._meta.concrete_fields:
        if isinstance(field, (FileField, ImageField)):
            yield field


def iter_models_with_upload_fields(app_label="magneto_app"):
    from django.apps import apps

    for model in apps.get_app_config(app_label).get_models():
        fields = list(iter_upload_fields(model))
        if fields:
            yield model, fields


def field_has_new_upload(field_file) -> bool:
    """True when the admin form attached a fresh file for this field."""
    if not field_file:
        return False

    try:
        if not field_file.name:
            return False
    except (ValueError, AttributeError):
        return False

    if getattr(field_file, "_committed", True):
        return False

    underlying = getattr(field_file, "file", None)
    return isinstance(underlying, UploadedFile) or hasattr(underlying, "read")
