"""
Compress raster images already stored in the CMS database / media folder.

Uses the same quality settings as the upload signal (JPEG 93, max 3840px edge).

Usage (from magneto_backend/):
    python manage.py compress_existing_images
    python manage.py compress_existing_images --dry-run
    python manage.py compress_existing_images --model OfferCard
    python manage.py compress_existing_images --model PrMediaItem --model OfferCard
"""

from django.apps import apps
from django.core.management.base import BaseCommand, CommandError

from magneto_app.image_compression import (
    compress_stored_file,
    iter_models_with_upload_fields,
    iter_upload_fields,
)


def _format_bytes(num):
    if num < 1024:
        return f"{num} B"
    if num < 1024 * 1024:
        return f"{num / 1024:.1f} KB"
    return f"{num / (1024 * 1024):.2f} MB"


class Command(BaseCommand):
    help = "Compress existing CMS images already saved in the database"

    def add_arguments(self, parser):
        parser.add_argument(
            "--dry-run",
            action="store_true",
            help="Show what would be compressed without writing files",
        )
        parser.add_argument(
            "--model",
            action="append",
            dest="models",
            metavar="NAME",
            help="Limit to one or more model names (e.g. OfferCard, PrMediaHero)",
        )

    def handle(self, *args, **options):
        dry_run = options["dry_run"]
        model_filter = {name.strip() for name in (options["models"] or []) if name.strip()}

        if model_filter:
            targets = []
            for model_name in sorted(model_filter):
                try:
                    model = apps.get_model("magneto_app", model_name)
                except LookupError as exc:
                    raise CommandError(f"Unknown model: {model_name}") from exc
                fields = list(iter_upload_fields(model))
                if not fields:
                    raise CommandError(f"Model {model_name} has no image/file fields")
                targets.append((model, fields))
        else:
            targets = list(iter_models_with_upload_fields())

        scanned = 0
        compressed_count = 0
        skipped = 0
        missing = 0
        errors = 0
        bytes_before = 0
        bytes_after = 0

        if dry_run:
            self.stdout.write(self.style.WARNING("Dry run — no files will be changed."))

        for model, fields in targets:
            model_label = model._meta.label
            queryset = model.objects.all().only("pk", *[f.name for f in fields])

            for instance in queryset.iterator(chunk_size=100):
                for field in fields:
                    field_file = getattr(instance, field.name)
                    scanned += 1

                    if not field_file:
                        skipped += 1
                        continue

                    try:
                        if not field_file.name:
                            skipped += 1
                            continue
                    except (ValueError, AttributeError):
                        skipped += 1
                        continue

                    if not field_file.storage.exists(field_file.name):
                        missing += 1
                        self.stdout.write(
                            self.style.WARNING(
                                f"Missing file: {model_label} pk={instance.pk} "
                                f"{field.name}={field_file.name}"
                            )
                        )
                        continue

                    try:
                        original_size = field_file.size
                    except OSError:
                        skipped += 1
                        continue

                    compressed = compress_stored_file(field_file)
                    if compressed is None:
                        skipped += 1
                        continue

                    new_size = compressed.size
                    saved = original_size - new_size
                    bytes_before += original_size
                    bytes_after += new_size
                    compressed_count += 1

                    line = (
                        f"{model_label} pk={instance.pk} {field.name}: "
                        f"{_format_bytes(original_size)} -> {_format_bytes(new_size)} "
                        f"({_format_bytes(saved)} saved)"
                    )

                    if dry_run:
                        self.stdout.write(self.style.NOTICE(f"[dry-run] {line}"))
                        continue

                    try:
                        output_name = compressed.name
                        field_file.save(output_name, compressed, save=False)
                        instance.save(update_fields=[field.name])
                        self.stdout.write(self.style.SUCCESS(line))
                    except OSError as exc:
                        errors += 1
                        self.stdout.write(
                            self.style.ERROR(
                                f"Failed {model_label} pk={instance.pk} {field.name}: {exc}"
                            )
                        )

        self.stdout.write("")
        self.stdout.write(
            self.style.MIGRATE_HEADING(
                f"Scanned {scanned} field(s); "
                f"compressed {compressed_count}; "
                f"skipped {skipped}; "
                f"missing {missing}; "
                f"errors {errors}"
            )
        )
        if compressed_count:
            total_saved = bytes_before - bytes_after
            self.stdout.write(
                f"Total saved: {_format_bytes(total_saved)} "
                f"({_format_bytes(bytes_before)} -> {_format_bytes(bytes_after)})"
            )
        if dry_run and compressed_count:
            self.stdout.write(
                self.style.WARNING("Re-run without --dry-run to apply compression.")
            )
