from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("magneto_app", "0014_pr_media_gallery_fields"),
    ]

    operations = [
        migrations.CreateModel(
            name="PageBannerSlide",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                (
                    "page",
                    models.CharField(
                        choices=[
                            ("store", "Store"),
                            ("food_zone", "Food Zone"),
                            ("events", "Events"),
                            ("fun_games", "Fun & Games"),
                            ("clubroom", "Office & Space"),
                        ],
                        db_index=True,
                        max_length=32,
                    ),
                ),
                ("image_url", models.FileField(blank=True, null=True, upload_to="uploads/")),
                ("alt_text", models.CharField(blank=True, default="", max_length=200)),
                ("order", models.PositiveIntegerField(default=0)),
            ],
            options={
                "verbose_name": "Page Banner Slide",
                "verbose_name_plural": "Page Banner Slides",
                "ordering": ["page", "order", "id"],
            },
        ),
    ]
