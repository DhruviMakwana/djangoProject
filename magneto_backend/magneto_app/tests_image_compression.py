import io

from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import SimpleTestCase
from PIL import Image

from magneto_app.image_compression import (
    compress_uploaded_file,
    field_has_new_upload,
)


class ImageCompressionTests(SimpleTestCase):
    def _jpeg_upload(self, size=(4000, 3000), quality=100, name="photo.jpg", noisy=False):
        buffer = io.BytesIO()
        img = Image.new("RGB", size, color=(220, 120, 40))
        if noisy:
            pixels = img.load()
            for y in range(0, size[1], 8):
                for x in range(0, size[0], 8):
                    pixels[x, y] = ((x * 17 + y * 31) % 255, (x * 13) % 255, (y * 19) % 255)
        img.save(buffer, format="JPEG", quality=quality)
        data = buffer.getvalue()
        return SimpleUploadedFile(name, data, content_type="image/jpeg"), len(data)

    def test_compresses_large_jpeg_without_visible_downgrade_settings(self):
        upload, original_size = self._jpeg_upload(noisy=True)
        compressed = compress_uploaded_file(upload)

        self.assertIsNotNone(compressed)
        self.assertLess(len(compressed), original_size)

        with Image.open(io.BytesIO(compressed.read())) as img:
            self.assertLessEqual(max(img.size), 3840)

    def test_keeps_small_or_already_optimized_upload(self):
        upload, _ = self._jpeg_upload(size=(800, 600), quality=85)
        compressed = compress_uploaded_file(upload)
        self.assertIsNone(compressed)

    def test_skips_svg(self):
        upload = SimpleUploadedFile(
            "icon.svg",
            b"<svg xmlns='http://www.w3.org/2000/svg'></svg>",
            content_type="image/svg+xml",
        )
        self.assertIsNone(compress_uploaded_file(upload))

    def test_field_has_new_upload(self):
        upload, _ = self._jpeg_upload(size=(200, 200))
        field_file = type("FieldFileStub", (), {})()
        field_file.name = upload.name
        field_file._committed = False
        field_file.file = upload
        self.assertTrue(field_has_new_upload(field_file))

        field_file._committed = True
        self.assertFalse(field_has_new_upload(field_file))
