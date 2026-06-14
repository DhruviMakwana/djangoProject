from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("magneto_app", "0017_alter_upcomingevent_optional_fields"),
    ]

    operations = [
        migrations.AlterField(
            model_name="contactreachinfo",
            name="email",
            field=models.CharField(blank=True, default="", max_length=100),
        ),
    ]
