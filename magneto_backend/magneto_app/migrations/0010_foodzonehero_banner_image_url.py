from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("magneto_app", "0009_storehero_banner_image_url"),
    ]

    operations = [
        migrations.AddField(
            model_name="foodzonehero",
            name="banner_image_url",
            field=models.FileField(blank=True, null=True, upload_to="uploads/"),
        ),
    ]
