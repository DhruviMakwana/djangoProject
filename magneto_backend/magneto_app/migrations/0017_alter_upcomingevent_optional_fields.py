from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("magneto_app", "0016_site_updates_squashed"),
    ]

    operations = [
        migrations.AlterField(
            model_name="upcomingevent",
            name="title",
            field=models.CharField(blank=True, default="", max_length=200),
        ),
        migrations.AlterField(
            model_name="upcomingevent",
            name="tag",
            field=models.CharField(blank=True, default="", max_length=100),
        ),
        migrations.AlterField(
            model_name="upcomingevent",
            name="description",
            field=models.TextField(blank=True, default=""),
        ),
    ]
