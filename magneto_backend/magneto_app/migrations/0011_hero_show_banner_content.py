from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("magneto_app", "0010_foodzonehero_banner_image_url"),
    ]

    operations = [
        migrations.AddField(
            model_name="herosectionhome",
            name="show_banner_content",
            field=models.BooleanField(
                default=True,
                help_text="When checked, title and text appear on the banner. When unchecked, only the banner image is shown. Home: controls the text column beside the slider.",
            ),
        ),
        migrations.AddField(
            model_name="eventhero",
            name="banner_image_url",
            field=models.FileField(blank=True, help_text="Background or full-width banner image (used for image-only mode or as hero backdrop).", null=True, upload_to="uploads/"),
        ),
        migrations.AddField(
            model_name="eventhero",
            name="show_banner_content",
            field=models.BooleanField(
                default=False,
                help_text="When checked, title and text appear on the banner. When unchecked, only the banner image is shown.",
            ),
        ),
        migrations.AddField(
            model_name="servicehero",
            name="banner_image_url",
            field=models.FileField(blank=True, help_text="Background or full-width banner image (used for image-only mode or as hero backdrop).", null=True, upload_to="uploads/"),
        ),
        migrations.AddField(
            model_name="servicehero",
            name="show_banner_content",
            field=models.BooleanField(
                default=True,
                help_text="When checked, title and text appear on the banner. When unchecked, only the banner image is shown.",
            ),
        ),
        migrations.AddField(
            model_name="abouthero",
            name="banner_image_url",
            field=models.FileField(blank=True, help_text="Background or full-width banner image (used for image-only mode or as hero backdrop).", null=True, upload_to="uploads/"),
        ),
        migrations.AddField(
            model_name="abouthero",
            name="show_banner_content",
            field=models.BooleanField(
                default=True,
                help_text="When checked, title and text appear on the banner. When unchecked, only the banner image is shown.",
            ),
        ),
        migrations.AddField(
            model_name="clubroomhero",
            name="banner_image_url",
            field=models.FileField(blank=True, help_text="Background or full-width banner image (used for image-only mode or as hero backdrop).", null=True, upload_to="uploads/"),
        ),
        migrations.AddField(
            model_name="clubroomhero",
            name="show_banner_content",
            field=models.BooleanField(
                default=True,
                help_text="When checked, title and text appear on the banner. When unchecked, only the banner image is shown.",
            ),
        ),
        migrations.AddField(
            model_name="officeshero",
            name="banner_image_url",
            field=models.FileField(blank=True, help_text="Background or full-width banner image (used for image-only mode or as hero backdrop).", null=True, upload_to="uploads/"),
        ),
        migrations.AddField(
            model_name="officeshero",
            name="show_banner_content",
            field=models.BooleanField(
                default=False,
                help_text="When checked, title and text appear on the banner. When unchecked, only the banner image is shown.",
            ),
        ),
        migrations.AddField(
            model_name="storehero",
            name="show_banner_content",
            field=models.BooleanField(
                default=False,
                help_text="When checked, title and text appear on the banner. When unchecked, only the banner image is shown.",
            ),
        ),
        migrations.AddField(
            model_name="foodzonehero",
            name="show_banner_content",
            field=models.BooleanField(
                default=False,
                help_text="When checked, title and text appear on the banner. When unchecked, only the banner image is shown.",
            ),
        ),
        migrations.AddField(
            model_name="fungameshero",
            name="banner_image_url",
            field=models.FileField(blank=True, help_text="Background or full-width banner image (used for image-only mode or as hero backdrop).", null=True, upload_to="uploads/"),
        ),
        migrations.AddField(
            model_name="fungameshero",
            name="show_banner_content",
            field=models.BooleanField(
                default=False,
                help_text="When checked, title and text appear on the banner. When unchecked, only the banner image is shown.",
            ),
        ),
        migrations.AddField(
            model_name="moviehero",
            name="banner_image_url",
            field=models.FileField(blank=True, help_text="Background or full-width banner image (used for image-only mode or as hero backdrop).", null=True, upload_to="uploads/"),
        ),
        migrations.AddField(
            model_name="moviehero",
            name="show_banner_content",
            field=models.BooleanField(
                default=True,
                help_text="When checked, title and text appear on the banner. When unchecked, only the banner image is shown.",
            ),
        ),
        migrations.AddField(
            model_name="contacthero",
            name="banner_image_url",
            field=models.FileField(blank=True, help_text="Background or full-width banner image (used for image-only mode or as hero backdrop).", null=True, upload_to="uploads/"),
        ),
        migrations.AddField(
            model_name="contacthero",
            name="show_banner_content",
            field=models.BooleanField(
                default=True,
                help_text="When checked, title and text appear on the banner. When unchecked, only the banner image is shown.",
            ),
        ),
        migrations.AlterField(
            model_name="storehero",
            name="banner_image_url",
            field=models.FileField(blank=True, help_text="Background or full-width banner image (used for image-only mode or as hero backdrop).", null=True, upload_to="uploads/"),
        ),
    ]
