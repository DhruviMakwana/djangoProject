from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("magneto_app", "0008_alter_floorplan_options_alter_mallmapstore_options"),
    ]

    operations = [
        migrations.AddField(
            model_name="storehero",
            name="banner_image_url",
            field=models.FileField(blank=True, null=True, upload_to="uploads/"),
        ),
    ]
