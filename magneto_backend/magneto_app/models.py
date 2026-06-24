from django.db import models
from tinymce.models import HTMLField

# Create your models here.
from django.contrib.auth.models import AbstractUser

BANNER_CONTENT_HELP = (
    "When checked, title and text appear on the banner. "
    "When unchecked, only the banner image is shown."
)
BANNER_IMAGE_HELP = "Banner slide 1 — full-width top banner."
BANNER_IMAGE_2_HELP = "Banner slide 2 — optional; auto-rotates with slide 1."
BANNER_IMAGE_3_HELP = "Banner slide 3 — optional; auto-rotates with other slides."


class User(AbstractUser):
    phone = models.CharField(max_length=15, blank=True, null=True)
    profile = models.ImageField(blank=True, null=True)

    def __str__(self):
        return self.username


# 1. Hero Section
class HeroSectionHome(models.Model):
    tagline = models.CharField(max_length=100, blank=True, default="")
    title = models.CharField(max_length=200, blank=True, default="")
    subtitle = models.TextField(blank=True, default="")
    btn1_text = models.CharField(max_length=50, blank=True, default="")
    btn1_link = models.CharField(max_length=200, blank=True, default="#")
    btn2_text = models.CharField(max_length=50, blank=True, default="")
    btn2_link = models.CharField(max_length=200, blank=True, default="#")
    
    stat1_number = models.CharField(max_length=50, blank=True, default="")
    stat1_label = models.CharField(max_length=50, blank=True, default="")
    stat2_number = models.CharField(max_length=50, blank=True, default="")
    stat2_label = models.CharField(max_length=50, blank=True, default="")
    stat3_number = models.CharField(max_length=50, blank=True, default="")
    stat3_label = models.CharField(max_length=50, blank=True, default="")
    stat4_number = models.CharField(max_length=50, blank=True, default="")
    stat4_label = models.CharField(max_length=50, blank=True, default="")
    image1_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    image2_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    image3_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    show_banner_content = models.BooleanField(
        default=True,
        help_text=BANNER_CONTENT_HELP + " Home: controls the text column beside the slider.",
    )

    class Meta:
        verbose_name = "1. Hero Section (Home)"
        verbose_name_plural = "1. Hero Section (Home)"

    def __str__(self):
        return "Home Page Hero Section Settings"


# 2. Iconic Boutiques Section & Brands
class IconicBoutiqueSection(models.Model):
    tag = models.CharField(max_length=100, default="The Collection")
    title = models.CharField(max_length=200, default="Iconic <span>Boutiques</span>")
    subtitle = models.TextField(default="Experience the pinnacle of craftsmanship, heritage, and design.")

    class Meta:
        verbose_name = "2. Iconic Boutiques Header"
        verbose_name_plural = "2. Iconic Boutiques Header"

    def __str__(self):
        return "Iconic Boutiques Section Header"


class IconicBoutiqueBrand(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=100)
    description = models.TextField()
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    font_family = models.CharField(max_length=100, blank=True, null=True)
    letter_spacing = models.CharField(max_length=50, blank=True, null=True)
    font_weight = models.CharField(max_length=50, blank=True, null=True)
    font_style = models.CharField(max_length=50, blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "2. Iconic Boutique Brand"
        verbose_name_plural = "2. Iconic Boutique Brands"

    def __str__(self):
        return self.name


# 3. Discover Extraordinary Section & Experiences
class ExtraordinarySection(models.Model):
    tag = models.CharField(max_length=100, default="Premium Services")
    title = models.CharField(max_length=200, default="Discover The <span>Extraordinary</span>")

    class Meta:
        verbose_name = "3. Discover Extraordinary Header"
        verbose_name_plural = "3. Discover Extraordinary Header"

    def __str__(self):
        return "Discover Extraordinary Header"


class ExtraordinaryExperience(models.Model):
    title = models.CharField(max_length=100)
    icon = models.CharField(max_length=50)
    description = models.TextField()
    link_text = models.CharField(max_length=100)
    link_url = models.CharField(max_length=200, default="#")
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "3. Extraordinary Experience"
        verbose_name_plural = "3. Extraordinary Experiences"

    def __str__(self):
        return self.title


# 4. YouTube Video Showcase Section
class VideoShowcaseSection(models.Model):
    tag = models.CharField(max_length=100, default="Visual Journal")
    title = models.CharField(max_length=200, default="Watch Magneto <span>In Motion</span>")
    description = models.TextField(default="A cinematic preview of the atmosphere, arrival experience, and curated energy that defines the Avinash Magneto Mall story.")
    youtube_embed_url = models.CharField(max_length=500, default="https://www.youtube.com/embed/eEiHKZC78wU")
    pills = models.CharField(max_length=500, default="Architecture tours, Lifestyle moments, Retail energy", help_text="Comma separated tags")

    class Meta:
        verbose_name = "4. Video Showcase Section"
        verbose_name_plural = "4. Video Showcase Section"

    def __str__(self):
        return "Video Showcase Section Settings"


# 5. Food & Dining Section & Spots
class DiningSection(models.Model):
    title = models.CharField(max_length=200, default="Culinary <span>Delights</span>")
    subtitle = models.TextField(default="From quick bites to gourmet meals, discover something for every palate.")

    class Meta:
        verbose_name = "5. Dining Section Header"
        verbose_name_plural = "5. Dining Section Header"

    def __str__(self):
        return "Dining Section Header"


class DiningSpot(models.Model):
    title = models.CharField(max_length=100)
    tag = models.CharField(max_length=100)
    description = models.TextField()
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    link = models.CharField(max_length=200, default="#")
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "5. Dining Spot"
        verbose_name_plural = "5. Dining Spots"

    def __str__(self):
        return self.title


# 6. Newsletter Subscription Section
class NewsletterSection(models.Model):
    tag = models.CharField(max_length=100, default="Stay Connected")
    title = models.CharField(max_length=200, default="Don’t miss a moment.")
    description = models.TextField(default="Get updates on live events, seasonal celebrations, and exclusive experiences at Avinash Magneto Mall.")

    class Meta:
        verbose_name = "6. Newsletter Header"
        verbose_name_plural = "6. Newsletter Header"

    def __str__(self):
        return "Newsletter Section Header"


class NewsletterMarqueeItem(models.Model):
    text = models.CharField(max_length=200)
    icon = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "6. Newsletter Marquee Item"
        verbose_name_plural = "6. Newsletter Marquee Items"

    def __str__(self):
        return self.text


class NewsletterSubscriber(models.Model):
    email = models.EmailField(unique=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-subscribed_at']
        verbose_name = "6. Subscriber"
        verbose_name_plural = "6. Subscribers"

    def __str__(self):
        return self.email


# 7. Events Page - Hero
class EventHero(models.Model):
    season = models.CharField(max_length=100, blank=True, default="")
    live_text = models.CharField(max_length=100, blank=True, default="")
    eyebrow = models.CharField(max_length=100, blank=True, default="")
    title = models.CharField(max_length=200, blank=True, default="")
    lead = models.TextField(blank=True, default="")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    banner_image_2_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_2_HELP)
    banner_image_3_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_3_HELP)
    show_banner_content = models.BooleanField(default=False, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "7. Event Hero Section"
        verbose_name_plural = "7. Event Hero Section"

    def __str__(self):
        return "Event Hero Settings"


# 8. Events Page - Highlights
class EventHighlight(models.Model):
    eyebrow = models.CharField(max_length=100)
    title = models.CharField(max_length=200)
    subtitle = models.TextField()
    cta = models.CharField(max_length=100, default="Claim offer")
    href = models.CharField(max_length=200, default="/contact")
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "8. Event Highlight Card"
        verbose_name_plural = "8. Event Highlight Cards"

    def __str__(self):
        return self.title


# 9. Events Page - Featured Events
class FeaturedEvent(models.Model):
    title = models.CharField(max_length=200)
    tag = models.CharField(max_length=100)
    event_date = models.DateTimeField(null=True, blank=True)
    time = models.CharField(max_length=100)
    description = models.TextField()
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "9. Featured Event"
        verbose_name_plural = "9. Featured Events"

    def __str__(self):
        return self.title


# 1. Home Page - Events & celebrations section header
class HomeEventsSection(models.Model):
    kicker = models.CharField(max_length=100, default="What's on at Magneto")
    title = models.CharField(max_length=200, default="Events & celebrations")
    lead = models.TextField(
        default=(
            "Seasonal atrium décor, brand meet-ups, cultural showcases, "
            "and community activations."
        )
    )
    cta_text = models.CharField(max_length=100, default="View all events →")
    cta_link = models.CharField(max_length=200, default="/events")

    class Meta:
        verbose_name = "1. Home Events Section Header"
        verbose_name_plural = "1. Home Events Section Header"

    def __str__(self):
        return "Home Events Section Header"


# 2. Events Page - Upcoming Events
class UpcomingEvent(models.Model):
    title = models.CharField(max_length=200, blank=True, default="")
    tag = models.CharField(max_length=100, blank=True, default="")
    event_date = models.DateTimeField(null=True, blank=True)
    description = models.TextField(blank=True, default="")
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "2. Upcoming Event"
        verbose_name_plural = "2. Upcoming Events"

    def __str__(self):
        return self.title


# 11. Services Page - Hero
class ServiceHero(models.Model):
    tag = models.CharField(max_length=100, blank=True, default="")
    title = models.CharField(max_length=200, blank=True, default="")
    description = models.TextField(blank=True, default="")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    banner_image_2_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_2_HELP)
    banner_image_3_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_3_HELP)
    show_banner_content = models.BooleanField(default=True, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "11. Service Hero Section"
        verbose_name_plural = "11. Service Hero Section"

    def __str__(self):
        return "Service Hero Settings"


# 12. Services Page - Service Items
class ServiceItem(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    icon = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "12. Service Item"
        verbose_name_plural = "12. Service Items"

    def __str__(self):
        return self.title


# 13. About Page - Hero
class AboutHero(models.Model):
    eyebrow = models.CharField(max_length=100, blank=True, default="")
    pill = models.CharField(max_length=100, blank=True, default="")
    title = models.CharField(max_length=200, blank=True, default="")
    lead = models.TextField(blank=True, default="")
    btn1_text = models.CharField(max_length=50, blank=True, default="")
    btn1_link = models.CharField(max_length=200, blank=True, default="#about-intro")
    btn2_text = models.CharField(max_length=50, blank=True, default="")
    btn2_link = models.CharField(max_length=200, blank=True, default="/contact")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    banner_image_2_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_2_HELP)
    banner_image_3_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_3_HELP)
    show_banner_content = models.BooleanField(default=True, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "13. About Hero Section"
        verbose_name_plural = "13. About Hero Section"

    def __str__(self):
        return "About Hero Settings"


# 14. About Page - Metrics
class AboutMetric(models.Model):
    SECTION_CHOICES = [
        ("mall_overview", "After banner (1M+, footfall, floors)"),
        ("excellence", "Page end (29+, 60+, 2Cr+, 250K+)"),
    ]

    value = models.CharField(max_length=50, blank=True, default="", verbose_name="Number")
    label = models.CharField(max_length=100, blank=True, default="", verbose_name="Description")
    section = models.CharField(
        max_length=20, choices=SECTION_CHOICES, default="excellence", verbose_name="Section on page"
    )
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "About metric"
        verbose_name_plural = "About metrics"

    def __str__(self):
        return f"{self.value} - {self.label}" if self.value or self.label else f"Metric #{self.id}"


class AboutOverviewFootnote(models.Model):
    text = models.CharField(
        max_length=300,
        blank=True,
        default="",
        verbose_name="Footnote under overview cards",
    )

    class Meta:
        verbose_name = "About overview footnote"
        verbose_name_plural = "About overview footnote"

    def __str__(self):
        return self.text[:60] if self.text else "Overview footnote"


# 15. About Page - Split Sections (trusted brand + landmark)
class AboutSplitSection(models.Model):
    kicker = models.CharField(max_length=100, blank=True, default="", verbose_name="Small label")
    title = models.CharField(max_length=200, blank=True, default="", verbose_name="Heading")
    para1 = models.TextField(blank=True, default="", verbose_name="First paragraph")
    para2 = models.TextField(blank=True, default="", verbose_name="Second paragraph")
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True, verbose_name="Section photo")
    is_reverse = models.BooleanField(default=False, verbose_name="Image on left")
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "About split section"
        verbose_name_plural = "About split sections"

    def __str__(self):
        return self.title or f"Split section #{self.id}"


# 16. About Page - PPT highlight sections (slide 10 & 11)
class AboutHighlightSection(models.Model):
    SECTION_LANDMARK = "landmark"
    SECTION_GROWTH = "growth"
    SECTION_CHOICES = [
        (SECTION_LANDMARK, "Landmark Achievement (PPT slide 10)"),
        (SECTION_GROWTH, "Driving Growth (PPT slide 11)"),
    ]

    key = models.CharField(max_length=20, choices=SECTION_CHOICES, unique=True, verbose_name="Section")
    heading = models.CharField(max_length=200, blank=True, default="", verbose_name="Section heading")
    intro = models.TextField(blank=True, default="", verbose_name="Introduction paragraph")
    image_url = models.FileField(
        upload_to="uploads/",
        blank=True,
        null=True,
        verbose_name="Section image (shown above cards, separate from card text)",
    )

    order = models.IntegerField(default=0, verbose_name="Section order on page")

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "About highlight section"
        verbose_name_plural = "About highlight sections"

    def __str__(self):
        return self.get_key_display()


class AboutHighlightCard(models.Model):
    SECTION_CHOICES = AboutHighlightSection.SECTION_CHOICES

    section = models.CharField(max_length=20, choices=SECTION_CHOICES, verbose_name="Section")
    heading = models.CharField(max_length=200, blank=True, default="", verbose_name="Card heading")
    subheading = models.CharField(max_length=200, blank=True, default="", verbose_name="Card subheading (optional)")
    content = models.TextField(blank=True, default="", verbose_name="Card content")
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['section', 'order', 'id']
        verbose_name = "About highlight card"
        verbose_name_plural = "About highlight cards"

    def __str__(self):
        return self.heading or f"Card #{self.id}"


# 20. Clubroom Page - Hero
class ClubroomHero(models.Model):
    pill1 = models.CharField(max_length=100, blank=True, default="")
    pill2 = models.CharField(max_length=100, blank=True, default="")
    title_prefix = models.CharField(max_length=100, blank=True, default="")
    title_glow = models.CharField(max_length=100, blank=True, default="")
    lead = models.TextField(blank=True, default="")
    btn1_text = models.CharField(max_length=100, blank=True, default="")
    btn1_link = models.CharField(max_length=200, blank=True, default="/contact")
    btn2_text = models.CharField(max_length=100, blank=True, default="")
    btn2_link = models.CharField(max_length=200, blank=True, default="#club-featured")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    banner_image_2_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_2_HELP)
    banner_image_3_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_3_HELP)
    show_banner_content = models.BooleanField(default=True, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "Office & Space banner"
        verbose_name_plural = "Office & Space banner"

    def __str__(self):
        return "Clubroom Hero Settings"


# 21. Clubroom Page - Marquee Items
class ClubroomMarqueeItem(models.Model):
    text = models.CharField(max_length=100)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "Office & Space marquee line"
        verbose_name_plural = "Office & Space marquee lines"

    def __str__(self):
        return self.text


# 22. Clubroom Page - Featured section
class ClubroomFeaturedHeader(models.Model):
    kicker = models.CharField(max_length=100, default="Featured nights", verbose_name="Small label")
    title = models.CharField(max_length=200, default="Experiences that own the weekend", verbose_name="Section heading")
    lead = models.TextField(
        default="Programming, service, and sound are treated like part of the venue experience, not a side note.",
        verbose_name="Section description",
    )

    class Meta:
        verbose_name = "Office & Space featured header"
        verbose_name_plural = "Office & Space featured header"

    def __str__(self):
        return self.title or "Featured header"


class ClubroomFeaturedNight(models.Model):
    title = models.CharField(max_length=200, verbose_name="Card title")
    tag = models.CharField(max_length=100, verbose_name="Card tag")
    description = models.TextField(verbose_name="Card description")
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True, verbose_name="Card photo")
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "Office & Space featured card"
        verbose_name_plural = "Office & Space featured cards"

    def __str__(self):
        return self.title


# 23. Clubroom Page - CTA Banner
class ClubroomCta(models.Model):
    title = models.CharField(max_length=200, default="Buyouts & brand nights", verbose_name="Heading")
    text = models.TextField(
        default="Full-floor takeovers, launch parties, and artist after-events with production, security, and hospitality managed through one Magneto desk.",
        verbose_name="Description",
    )
    btn_text = models.CharField(max_length=100, default="Plan an event", verbose_name="Button text")
    btn_link = models.CharField(max_length=200, default="/contact", verbose_name="Button link")

    class Meta:
        verbose_name = "Office & Space enquiry banner"
        verbose_name_plural = "Office & Space enquiry banner"

    def __str__(self):
        return self.title or "Enquiry banner"


# 24. Clubroom Page - Brand & Collaboration
class ClubroomBrandCollabHeader(models.Model):
    kicker = models.CharField(max_length=100, blank=True, default="", verbose_name="Small label")
    title = models.CharField(max_length=200, blank=True, default="", verbose_name="Section heading")
    lead = models.TextField(blank=True, default="", verbose_name="Section description")

    class Meta:
        verbose_name = "Brand & collaboration header"
        verbose_name_plural = "Brand & collaboration header"

    def __str__(self):
        return self.title or "Brand & collaboration"


class ClubroomBrandCollabCard(models.Model):
    title = models.CharField(max_length=200, blank=True, default="", verbose_name="Brand name")
    description = models.TextField(blank=True, default="", verbose_name="Collaboration description")
    image_url = models.FileField(upload_to="uploads/", blank=True, null=True, verbose_name="Brand photo")
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Brand & collaboration card"
        verbose_name_plural = "Brand & collaboration cards"

    def __str__(self):
        return self.title or f"Brand card #{self.id}"


# 26. Offices Page - Hero
class OfficesHero(models.Model):
    kicker = models.CharField(max_length=100, blank=True, default="")
    title = models.CharField(max_length=200, blank=True, default="")
    lead = models.TextField(blank=True, default="")
    btn1_text = models.CharField(max_length=100, blank=True, default="")
    btn1_link = models.CharField(max_length=200, blank=True, default="/contact")
    btn2_text = models.CharField(max_length=100, blank=True, default="")
    btn2_link = models.CharField(max_length=200, blank=True, default="#offices-spec")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    banner_image_2_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_2_HELP)
    banner_image_3_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_3_HELP)
    show_banner_content = models.BooleanField(default=False, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "26. Offices Hero"
        verbose_name_plural = "26. Offices Hero"

    def __str__(self):
        return "Offices Hero Settings"


# 27. Offices Page - Stats
class OfficesStat(models.Model):
    value = models.CharField(max_length=50)
    label = models.CharField(max_length=100)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "27. Offices Stat"
        verbose_name_plural = "27. Offices Stats"

    def __str__(self):
        return f"{self.value} - {self.label}"


# 28. Offices Page - Split Sections (Specifications / Amenities)
class OfficesSplitSection(models.Model):
    kicker = models.CharField(max_length=100)
    title = models.CharField(max_length=200)
    para1 = models.TextField()
    para2 = models.TextField(blank=True, null=True)
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    is_reverse = models.BooleanField(default=False)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "28. Offices Split Section"
        verbose_name_plural = "28. Offices Split Sections"

    def __str__(self):
        return self.title


# 29. Offices Page - Operations Header & Services
class OfficesOperationsHeader(models.Model):
    kicker = models.CharField(max_length=100, default="Operations")
    title = models.CharField(max_length=200, default="One command layer for the tower")
    lead = models.TextField(default="Facilities, IT handoffs, and crisis playbooks are written for a mixed-use asset, so your workplace team inherits clarity on day one.")

    class Meta:
        verbose_name = "29. Offices Operations Header"
        verbose_name_plural = "29. Offices Operations Header"

    def __str__(self):
        return "Offices Operations Header"


class OfficesService(models.Model):
    title = models.CharField(max_length=200)
    text = models.TextField()
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "29. Offices Service"
        verbose_name_plural = "29. Offices Services"

    def __str__(self):
        return self.title


# 30. Offices Page - Inventory Header & Suites
class OfficesInventoryHeader(models.Model):
    kicker = models.CharField(max_length=100, default="Inventory")
    title = models.CharField(max_length=200, default="Staged suites & floor plates")
    lead = models.TextField(default="Six reference configurations for tours, each with a distinct visual story, furniture palette, and load charts ready for your fit-out architect.")

    class Meta:
        verbose_name = "30. Offices Inventory Header"
        verbose_name_plural = "30. Offices Inventory Header"

    def __str__(self):
        return "Offices Inventory Header"


class OfficesSuite(models.Model):
    title = models.CharField(max_length=200)
    text = models.TextField()
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "30. Offices Suite"
        verbose_name_plural = "30. Offices Suites"

    def __str__(self):
        return self.title


# 31. Offices Page - CTA
class OfficesCta(models.Model):
    title = models.CharField(max_length=200, default="Talk to the Magneto workplace studio")
    text = models.TextField(default="Brokers, occupiers, and architect teams can request stacking plans, load charts, test-fit overlays, and a same-week walkthrough with engineering on the line.")
    btn_text = models.CharField(max_length=100, default="Email leasing")
    btn_link = models.CharField(max_length=200, default="/contact")

    class Meta:
        verbose_name = "31. Offices CTA Banner"
        verbose_name_plural = "31. Offices CTA Banner"

    def __str__(self):
        return "Offices CTA Banner Settings"


# 32. Store Page
class StoreHero(models.Model):
    tagline = models.CharField(max_length=100, blank=True, default="")
    title = models.CharField(max_length=200, blank=True, default="")
    description = models.TextField(blank=True, default="")
    stat1_num = models.CharField(max_length=50, default="10+")
    stat1_label = models.CharField(max_length=50, default="Brands")
    stat2_num = models.CharField(max_length=50, default="4")
    stat2_label = models.CharField(max_length=50, default="Categories")
    stat3_num = models.CharField(max_length=50, default="3")
    stat3_label = models.CharField(max_length=50, default="Floors")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    banner_image_2_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_2_HELP)
    banner_image_3_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_3_HELP)
    show_banner_content = models.BooleanField(default=False, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "32. Store Hero Section"
        verbose_name_plural = "32. Store Hero Section"

    def __str__(self):
        return "Store Hero Settings"


class StoreBrand(models.Model):
    name = models.CharField(max_length=100)
    tagline = models.CharField(max_length=200)
    category = models.CharField(max_length=100)
    floor = models.CharField(max_length=100)
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    size = models.CharField(max_length=50, default="normal", help_text="featured, normal, or wide")
    is_featured_slide = models.BooleanField(default=False)
    slide_description = models.TextField(blank=True, null=True)
    slide_category = models.CharField(max_length=100, blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['name', 'id']
        verbose_name = "32. Store Brand"
        verbose_name_plural = "32. Store Brands"

    def __str__(self):
        return self.name


# 33. Food Zone Page
class FoodZoneHero(models.Model):
    tagline = models.CharField(max_length=100, blank=True, default="")
    title = models.CharField(max_length=200, blank=True, default="")
    description = models.TextField(blank=True, default="")
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    banner_image_2_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_2_HELP)
    banner_image_3_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_3_HELP)
    stat1_num = models.CharField(max_length=50, default="9+")
    stat1_label = models.CharField(max_length=50, default="Restaurants")
    stat2_num = models.CharField(max_length=50, default="5")
    stat2_label = models.CharField(max_length=50, default="Cuisines")
    stat3_num = models.CharField(max_length=50, default="Mon – Sun")
    stat3_label = models.CharField(max_length=50, default="11 AM – 1 AM")
    show_banner_content = models.BooleanField(default=False, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "33. Food Zone Hero Section"
        verbose_name_plural = "33. Food Zone Hero Section"

    def __str__(self):
        return "Food Zone Hero Settings"


class FoodZoneRestaurant(models.Model):
    CATEGORY_CHOICES = [
        ('Dine-In', 'Dine-In'),
        ('Cafe', 'Cafe'),
        ('Drinks & Nightlife', 'Drinks & Nightlife'),
        ('Desserts', 'Desserts'),
        ('Quick Bites', 'Quick Bites'),
        ('Pubs & Resto-Bars', 'Pubs & Resto-Bars'),
        ('Ice Cream', 'Ice Cream'),
    ]

    CUISINE_CHOICES = [
        ('North Indian · Mughlai', 'North Indian · Mughlai'),
        ('Café · Continental', 'Café · Continental'),
        ('Japanese · Sushi', 'Japanese · Sushi'),
        ('Italian · Pizza', 'Italian · Pizza'),
        ('Cocktails · Tapas', 'Cocktails · Tapas'),
        ('Desserts · Bakery', 'Desserts · Bakery'),
        ('Street Food · North Indian', 'Street Food · North Indian'),
        ('Pubs · Craft Beer', 'Pubs · Craft Beer'),
        ('Italian · Ice Cream', 'Italian · Ice Cream'),
        ('Chinese', 'Chinese'),
        ('South Indian', 'South Indian'),
        ('Mexican', 'Mexican'),
        ('Multi-Cuisine', 'Multi-Cuisine'),
    ]

    name = models.CharField(max_length=100)
    cuisine = models.CharField(max_length=200, choices=CUISINE_CHOICES, default='Multi-Cuisine')
    category = models.CharField(max_length=100, choices=CATEGORY_CHOICES, default='Dine-In')
    place = models.CharField(max_length=100, default="Restaurant")
    floor = models.CharField(max_length=100)
    open_time = models.CharField(max_length=100, default="11:00 AM – 11:00 PM")
    is_open = models.BooleanField(default=True)
    description = models.TextField()
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['name', 'id']
        verbose_name = "33. Food Zone Restaurant"
        verbose_name_plural = "33. Food Zone Restaurants"

    def __str__(self):
        return self.name


# 34. Fun & Games Page
class FunGamesHero(models.Model):
    kicker = models.CharField(max_length=100, blank=True, default="")
    title = models.CharField(max_length=200, blank=True, default="")
    lead = models.TextField(blank=True, default="")
    btn1_text = models.CharField(max_length=50, blank=True, default="")
    btn1_link = models.CharField(max_length=200, blank=True, default="/contact")
    btn2_text = models.CharField(max_length=50, blank=True, default="")
    btn2_link = models.CharField(max_length=200, blank=True, default="#fun-experiences")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    banner_image_2_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_2_HELP)
    banner_image_3_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_3_HELP)
    show_banner_content = models.BooleanField(default=False, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "34. Fun Games Hero"
        verbose_name_plural = "34. Fun Games Hero"

    def __str__(self):
        return "Fun Games Hero Settings"


class FunGamesStat(models.Model):
    value = models.CharField(max_length=50)
    label = models.CharField(max_length=100)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "34. Fun Games Stat Block"
        verbose_name_plural = "34. Fun Games Stat Blocks"

    def __str__(self):
        return f"{self.value} - {self.label}"


class FunGamesBanner(models.Model):
    kicker = models.CharField(max_length=100, default="Inside the mall")
    title = models.CharField(max_length=200, default="Same roof as retail &amp; dining")
    description = models.TextField(default="Enter from the Grand Plaza escalators or the east parking bridge. Strollers, shopping bags, and birthday cakes move on separate lanes so families never feel rushed.")
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)

    class Meta:
        verbose_name = "34. Fun Games Strip Banner"
        verbose_name_plural = "34. Fun Games Strip Banner"

    def __str__(self):
        return "Fun Games Strip Banner Settings"


class FunGamesFeature(models.Model):
    title = models.CharField(max_length=100)
    tag = models.CharField(max_length=100)
    text = models.TextField()
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "34. Fun Games Feature"
        verbose_name_plural = "34. Fun Games Features"

    def __str__(self):
        return self.title


class FunGamesStory(models.Model):
    kicker = models.CharField(max_length=100, default="Hosted celebrations")
    title = models.CharField(max_length=200, default="Parties with a floor manager, not a clipboard")
    text1 = models.TextField(default="Birthdays, team wins, and product launches get a single Magneto play producer. Timeline, catering handoffs, photography angles, and security briefs are rehearsed before guests arrive.")
    text2 = models.TextField(default="Add-ons include prize upgrades, custom redemption bundles, and after-hours bowling with a private DJ feed.")
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)

    class Meta:
        verbose_name = "34. Fun Games Story Split"
        verbose_name_plural = "34. Fun Games Story Split"

    def __str__(self):
        return "Fun Games Story Split Settings"


class FunGamesPass(models.Model):
    tag = models.CharField(max_length=100)
    title = models.CharField(max_length=100)
    text = models.TextField()
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "34. Fun Games Pass Card"
        verbose_name_plural = "34. Fun Games Pass Cards"

    def __str__(self):
        return self.title


class FunGamesCta(models.Model):
    title = models.CharField(max_length=200, default="School groups &amp; summer camps")
    text = models.TextField(default="Chaperone ratios, wristband colours, and staggered arena entries. We coordinate with mall security and your bus bay so arrival feels calm.")
    btn_text = models.CharField(max_length=50, default="Enquire now")
    btn_link = models.CharField(max_length=200, default="/contact")

    class Meta:
        verbose_name = "34. Fun Games CTA"
        verbose_name_plural = "34. Fun Games CTA"

    def __str__(self):
        return "Fun Games CTA Settings"


# 35. Movies Page
class MovieHero(models.Model):
    eyebrow = models.CharField(max_length=100, blank=True, default="")
    title = models.CharField(max_length=200, blank=True, default="")
    lead = models.TextField(blank=True, default="")
    formats = models.CharField(max_length=200, default="IMAX, 4DX, Dolby Atmos", help_text="Comma-separated formats")
    stat1_num = models.CharField(max_length=50, default="8")
    stat1_label = models.CharField(max_length=50, default="Auditoriums")
    stat2_num = models.CharField(max_length=50, default="4K")
    stat2_label = models.CharField(max_length=50, default="Laser line-up")
    stat3_num = models.CharField(max_length=50, default="24/7")
    stat3_label = models.CharField(max_length=50, default="Online booking")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    banner_image_2_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_2_HELP)
    banner_image_3_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_3_HELP)
    show_banner_content = models.BooleanField(default=True, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "35. Movie Hero"
        verbose_name_plural = "35. Movie Hero"

    def __str__(self):
        return "Movie Hero Settings"


class MovieExperience(models.Model):
    title = models.CharField(max_length=100)
    text = models.TextField()
    icon_svg = models.TextField(help_text="Raw SVG code or class name")
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "35. Movie Experience Item"
        verbose_name_plural = "35. Movie Experience Items"

    def __str__(self):
        return self.title


class Movie(models.Model):
    title = models.CharField(max_length=200)
    genre = models.CharField(max_length=100)
    rating = models.CharField(max_length=50)
    duration = models.CharField(max_length=50)
    poster_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    times = models.CharField(max_length=200, help_text="Comma-separated showtimes")
    synopsis = models.TextField()
    category = models.CharField(max_length=50, help_text="family, thriller, or animated")
    is_spotlight = models.BooleanField(default=False)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "35. Movie"
        verbose_name_plural = "35. Movies"

    def __str__(self):
        return self.title


class MovieCategorySection(models.Model):
    slug = models.CharField(max_length=100, help_text="e.g. family, thriller, animated")
    eyebrow = models.CharField(max_length=100)
    title = models.CharField(max_length=200)
    lead = models.TextField()
    use_band = models.BooleanField(default=False)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "35. Movie Category Section Header"
        verbose_name_plural = "35. Movie Category Section Headers"

    def __str__(self):
        return self.title


class MovieMarquee(models.Model):
    text = models.CharField(max_length=500, default="Magneto Premiere Club - Complimentary upgrades on Tuesdays - Priority IMAX access - Partner dining credits")

    class Meta:
        verbose_name = "35. Movie Marquee Text"
        verbose_name_plural = "35. Movie Marquee Text"

    def __str__(self):
        return self.text[:50]


class MovieCta(models.Model):
    kicker = models.CharField(max_length=100, default="Concierge")
    title = models.CharField(max_length=200, default="Corporate screenings &amp; school groups")
    text = models.TextField(default="Block bookings, branded foyers, and catering packages. Our events team handles technical checks and guest flow.")
    btn_text = models.CharField(max_length=50, default="Plan an event")
    btn_link = models.CharField(max_length=200, default="/contact")

    class Meta:
        verbose_name = "35. Movie CTA Section"
        verbose_name_plural = "35. Movie CTA Section"

    def __str__(self):
        return "Movie CTA Settings"


# 36. Contact Inquiry
class ContactInquiry(models.Model):
    INQUIRY_TYPE_CHOICES = [
        ('visit', 'Visit, parking & directions'),
        ('guest', 'Guest services & concierge'),
        ('leasing', 'Leasing, retail & F&B'),
        ('events', 'Events, activations & partnerships'),
        ('cinema', 'Cinemas & private screenings'),
        ('club', 'Club Room & nightlife'),
        ('offices', 'Offices & workplace'),
        ('feedback', 'Feedback & compliments'),
        ('other', 'Other'),
    ]

    name = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=50, blank=True, null=True)
    subject = models.CharField(max_length=200)
    inquiry_type = models.CharField(max_length=50, choices=INQUIRY_TYPE_CHOICES)
    message = models.TextField()
    submitted_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-submitted_at']
        verbose_name = "11. Contact Form Submission"
        verbose_name_plural = "11. Contact Form Submissions"

    def __str__(self):
        return f"{self.name} - {self.subject} ({self.get_inquiry_type_display()})"


# 37. Contact Page Models
class ContactHero(models.Model):
    season_text = models.CharField(max_length=100, blank=True, default="")
    languages_text = models.CharField(max_length=200, blank=True, default="")
    eyebrow = models.CharField(max_length=100, blank=True, default="")
    title = models.CharField(max_length=200, blank=True, default="")
    lead = models.TextField(blank=True, default="")
    btn1_text = models.CharField(max_length=100, blank=True, default="")
    btn1_link = models.CharField(max_length=200, blank=True, default="#contact-form")
    btn2_text = models.CharField(max_length=100, blank=True, default="")
    btn2_link = models.CharField(max_length=200, blank=True, default="#contact-map")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    banner_image_2_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_2_HELP)
    banner_image_3_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_3_HELP)
    show_banner_content = models.BooleanField(default=True, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "Contact Hero"
        verbose_name_plural = "Contact Hero"

    def __str__(self):
        return "Contact Page Hero Settings"


class ContactMarqueeItem(models.Model):
    text = models.CharField(max_length=200)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "Contact Marquee Item"
        verbose_name_plural = "Contact Marquee Items"

    def __str__(self):
        return self.text


class ContactStat(models.Model):
    value = models.CharField(max_length=100)
    label = models.CharField(max_length=100)
    icon_svg = models.TextField(help_text="Raw SVG path code (d attribute) or raw SVG code")
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "Contact Stat"
        verbose_name_plural = "Contact Stats"

    def __str__(self):
        return f"{self.value} - {self.label}"


class ContactReachInfo(models.Model):
    connect_kicker = models.CharField(max_length=100, default="Connect")
    connect_title = models.CharField(max_length=200, default="Message, details, and directions—in one view")
    connect_lead = models.TextField(default="Share your request on the left; keep address, phone, and map context alongside for a seamless handoff to our guest teams.")
    
    form_kicker = models.CharField(max_length=100, default="Private note")
    form_title = models.CharField(max_length=200, default="Send a message")
    form_subtitle = models.TextField(default="Mall-style routing—share how we should reach you and the team that should own the reply.")
    
    reach_kicker = models.CharField(max_length=100, default="Visit")
    reach_title = models.CharField(max_length=200, default="Reach us")
    address = models.CharField(
        max_length=255,
        default=(
            "NH 53, Great Eastern Rd, beside Signature Homes 2, Jivan Vihar, "
            "Labhandih, Raipur, Chhattisgarh 492001"
        ),
    )
    phone = models.CharField(max_length=50, default="07712259301")
    email = models.CharField(max_length=100, blank=True, default="")
    
    map_kicker = models.CharField(max_length=100, default="Arrival")
    map_title = models.CharField(max_length=200, default="Getting here")
    map_lead = models.TextField(default="Preview the district—switch to your preferred maps app on mobile for turn-by-turn routing.")
    map_iframe_src = models.CharField(
        max_length=500,
        default="https://maps.google.com/maps?q=21.2408168,81.6842606&hl=en&z=17&output=embed",
    )

    class Meta:
        verbose_name = "Contact Reach Info"
        verbose_name_plural = "Contact Reach Info"

    def __str__(self):
        return "Contact Page Reach Info & Map Settings"


class ContactDepartment(models.Model):
    kicker = models.CharField(max_length=100)
    title = models.CharField(max_length=100)
    description = models.TextField()
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    alt_text = models.CharField(max_length=200, blank=True, null=True)
    cta_text = models.CharField(max_length=100)
    cta_link = models.CharField(max_length=200)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "37. Contact Department Card"
        verbose_name_plural = "37. Contact Department Cards"

    def __str__(self):
        return self.title


class ContactBottomCta(models.Model):
    kicker = models.CharField(max_length=100, default="By appointment")
    title = models.CharField(max_length=200, default="Tour Magneto with a host")
    text = models.TextField(default="Leasing walks, press previews, and VIP cinema experiences are scheduled in 45-minute windows—tell us your arrival corridor and we will stage the route.")
    btn_text = models.CharField(max_length=100, default="Request a walkthrough")
    btn_link = models.CharField(max_length=200, default="mailto:visits@magnetomall.example")

    class Meta:
        verbose_name = "Contact Bottom CTA"
        verbose_name_plural = "Contact Bottom CTA"

    def __str__(self):
        return "Contact Bottom CTA Settings"


# 38. Privacy Policy Model
# 14. PR & Media Page
class PrMediaHero(models.Model):
    eyebrow = models.CharField(max_length=100, blank=True, default="")
    title = models.CharField(max_length=200, blank=True, default="")
    lead = models.TextField(blank=True, default="")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    banner_image_2_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_2_HELP)
    banner_image_3_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_3_HELP)
    show_banner_content = models.BooleanField(default=True)
    gallery_kicker = models.CharField(max_length=100, blank=True, default="")
    gallery_title = models.CharField(max_length=200, blank=True, default="")
    gallery_lead = models.TextField(blank=True, default="")
    spotlight_kicker = models.CharField(max_length=100, blank=True, default="")
    spotlight_title = models.CharField(max_length=200, blank=True, default="")

    class Meta:
        verbose_name = "14. PR & Media Hero"
        verbose_name_plural = "14. PR & Media Hero"

    def __str__(self):
        return "PR & Media Hero"


class PrMediaItem(models.Model):
    CATEGORY_CHOICES = [
        ("press", "Press coverage"),
        ("social", "Social media"),
        ("campaign", "Campaign"),
        ("new_launch", "New launch"),
    ]

    title = models.CharField(max_length=200)
    caption = models.TextField(blank=True)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES, default="press")
    image_url = models.FileField(upload_to="uploads/", blank=True, null=True)
    external_link = models.URLField(blank=True)
    published_label = models.CharField(
        max_length=80,
        blank=True,
        help_text="Display date or label, e.g. March 2026",
    )
    order = models.IntegerField(default=0)
    is_featured = models.BooleanField(default=False)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "14. PR & Media Item"
        verbose_name_plural = "14. PR & Media Items"

    def __str__(self):
        return self.title


# 15. Offers Page
class OffersHero(models.Model):
    eyebrow = models.CharField(max_length=100, blank=True, default="", verbose_name="Banner small label")
    title = models.CharField(max_length=200, blank=True, default="", verbose_name="Banner heading")
    lead = models.TextField(blank=True, default="", verbose_name="Banner description")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    banner_image_2_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_2_HELP)
    banner_image_3_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_3_HELP)
    show_banner_content = models.BooleanField(default=False, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "Offers banner"
        verbose_name_plural = "Offers banner"

    def __str__(self):
        return "Offers Hero"


class OfferCard(models.Model):
    title = models.CharField(max_length=200, blank=True, default="", verbose_name="Offer title")
    description = models.TextField(blank=True, default="", verbose_name="Offer description")
    image_url = models.FileField(upload_to="uploads/", blank=True, null=True, verbose_name="Offer photo")
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Offer card"
        verbose_name_plural = "Offer cards"

    def __str__(self):
        return self.title or f"Offer #{self.id}"


class PrivacyPolicy(models.Model):
    title = models.CharField(max_length=200, default="Privacy Policy")
    description = HTMLField(default="<p>Privacy Policy Content goes here...</p>", help_text="Privacy Policy description/content")
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "38. Privacy Policy"
        verbose_name_plural = "38. Privacy Policy"

    def __str__(self):
        return self.title






# 39. Mall Map Store Model (Independent)
class MallMapStore(models.Model):
    FLOOR_CHOICES = [
        ('ground', 'Ground Floor'),
        ('first', 'First Floor'),
        ('second', 'Second Floor'),
        ('third', 'Third Floor'),
    ]

    id_code = models.CharField(max_length=50, unique=True, help_text="e.g. ground-01, first-02")
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=100)
    icon = models.CharField(max_length=50, default="bag", help_text="Lucide icon name or type")
    description = models.TextField()
    floor_id = models.CharField(max_length=50, choices=FLOOR_CHOICES)
    block_index = models.IntegerField(help_text="Index (0-based) of the layout block on this floor.")
    zone = models.CharField(max_length=50, default="shopping", help_text="e.g. retail, beauty, food, atrium, services, sports, gaming, etc.")
    popular = models.BooleanField(default=False)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['floor_id', 'block_index']
        verbose_name = "13. Mall Map Store"
        verbose_name_plural = "13. Mall Map Stores"

    def __str__(self):
        return f"{self.name} - Unit {self.block_index + 1} ({self.get_floor_id_display()})"


class FloorPlan(models.Model):
    FLOOR_CHOICES = [
        ('ground', 'Ground Floor'),
        ('first', 'First Floor'),
        ('second', 'Second Floor'),
        ('third', 'Third Floor'),
    ]
    floor_id = models.CharField(max_length=50, choices=FLOOR_CHOICES, unique=True)
    image = models.FileField(upload_to='uploads/', blank=True, null=True)

    class Meta:
        verbose_name = "13. Mall Map Floor Plan"
        verbose_name_plural = "13. Mall Map Floor Plans"

    def __str__(self):
        return f"Floor Plan - {self.get_floor_id_display()}"


class PageBannerSlide(models.Model):
    """Extra full-width banner images per page (hero banner_image_url is always slide 1)."""

    PAGE_CHOICES = [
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
    ]

    page = models.CharField(max_length=32, choices=PAGE_CHOICES, db_index=True)
    image_url = models.FileField(upload_to="uploads/", blank=True, null=True)
    alt_text = models.CharField(max_length=200, blank=True, default="")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["page", "order", "id"]
        verbose_name = "Page Banner Slide"
        verbose_name_plural = "Page Banner Slides"

    def __str__(self):
        return f"{self.get_page_display()} — slide {self.order}"


# Per-page SEO (proxy models registered in page_seo_admin.py)
from magneto_app.page_seo import (  # noqa: E402,F401
    PageSeo,
    HomeSeo,
    EventsSeo,
    EventsEnquireSeo,
    ServicesSeo,
    AboutSeo,
    ClubroomSeo,
    ClubroomEnquireSeo,
    ClubroomOfficesEnquireSeo,
    StoreSeo,
    FoodZoneSeo,
    FunGamesSeo,
    MoviesSeo,
    ContactSeo,
    PrivacySeo,
    MallMapSeo,
    PrMediaSeo,
    OffersSeo,
)

from magneto_app.page_banner_proxies import (  # noqa: E402,F401
    EventsPageBannerSlide,
    StorePageBannerSlide,
    FoodZonePageBannerSlide,
    FunGamesPageBannerSlide,
    ClubroomPageBannerSlide,
    OfficesPageBannerSlide,
    MoviesPageBannerSlide,
    ServicesPageBannerSlide,
    ContactPageBannerSlide,
    AboutPageBannerSlide,
    OffersPageBannerSlide,
    PrMediaPageBannerSlide,
)

