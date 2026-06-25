from django.db import migrations, models


FLOOR_CHOICES = [
    ("ground", "Ground Floor"),
    ("first", "First Floor"),
    ("second", "Second Floor"),
    ("third", "Third Floor"),
    ("fourth", "Fourth Floor"),
    ("fifth", "Fifth Floor"),
    ("sixth", "Sixth Floor"),
]


class Migration(migrations.Migration):

    dependencies = [
        ("magneto_app", "0022_pageseo_aboutpagebannerslide_clubroompagebannerslide_and_more"),
    ]

    operations = [
        migrations.AlterField(
            model_name="floorplan",
            name="floor_id",
            field=models.CharField(choices=FLOOR_CHOICES, max_length=50, unique=True),
        ),
        migrations.AlterField(
            model_name="mallmapstore",
            name="floor_id",
            field=models.CharField(choices=FLOOR_CHOICES, max_length=50),
        ),
    ]
