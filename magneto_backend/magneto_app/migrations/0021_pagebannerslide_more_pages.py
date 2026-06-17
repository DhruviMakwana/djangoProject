from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("magneto_app", "0020_prmediaitem_new_launch_category"),
    ]

    operations = [
        migrations.AlterField(
            model_name="pagebannerslide",
            name="page",
            field=models.CharField(
                choices=[
                    ("store", "Store"),
                    ("food_zone", "Food Zone"),
                    ("events", "Events"),
                    ("fun_games", "Fun & Games"),
                    ("clubroom", "Office & Space"),
                    ("offices", "Offices"),
                    ("movies", "Movies"),
                    ("services", "Services"),
                    ("contact", "Contact"),
                    ("about", "About"),
                    ("offers", "Offers"),
                    ("pr_media", "PR & Media"),
                ],
                db_index=True,
                max_length=32,
            ),
        ),
    ]
