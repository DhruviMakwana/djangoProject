from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("magneto_app", "0011_hero_show_banner_content"),
    ]

    operations = [
        migrations.AlterField(
            model_name="contactreachinfo",
            name="address",
            field=models.CharField(
                default=(
                    "NH 53, Great Eastern Rd, beside Signature Homes 2, Jivan Vihar, "
                    "Labhandih, Raipur, Chhattisgarh 492001"
                ),
                max_length=255,
            ),
        ),
        migrations.AlterField(
            model_name="contactreachinfo",
            name="phone",
            field=models.CharField(default="07712259301", max_length=50),
        ),
        migrations.AlterField(
            model_name="contactreachinfo",
            name="email",
            field=models.CharField(default="info@magnetothemall.com", max_length=100),
        ),
        migrations.AlterField(
            model_name="contactreachinfo",
            name="map_iframe_src",
            field=models.CharField(
                default="https://maps.google.com/maps?q=21.2408168,81.6842606&hl=en&z=17&output=embed",
                max_length=500,
            ),
        ),
    ]
