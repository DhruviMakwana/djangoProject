from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("magneto_app", "0019_brand_collaboration"),
    ]

    operations = [
        migrations.AlterField(
            model_name="prmediaitem",
            name="category",
            field=models.CharField(
                choices=[
                    ("press", "Press coverage"),
                    ("social", "Social media"),
                    ("campaign", "Campaign"),
                    ("new_launch", "New launch"),
                ],
                default="press",
                max_length=30,
            ),
        ),
    ]
