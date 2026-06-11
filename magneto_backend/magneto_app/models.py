from django.db import models
from tinymce.models import HTMLField

# Create your models here.
from django.contrib.auth.models import AbstractUser

BANNER_CONTENT_HELP = (
    "When checked, title and text appear on the banner. "
    "When unchecked, only the banner image is shown."
)
BANNER_IMAGE_HELP = "Background or full-width banner image (used for image-only mode or as hero backdrop)."


class User(AbstractUser):
    phone = models.CharField(max_length=15, blank=True, null=True)
    profile = models.ImageField(blank=True, null=True)

    def __str__(self):
        return self.username


# 1. Hero Section
class HeroSectionHome(models.Model):
    tagline = models.CharField(max_length=100, default="Curated Luxury")
    title = models.CharField(max_length=200, default="The Magneto <br /> Experience")
    subtitle = models.TextField(default="Discover a world where architectural grandeur meets exclusive designer collections. Your journey into high-end retail excellence starts here.")
    btn1_text = models.CharField(max_length=50, default="Explore Collections")
    btn1_link = models.CharField(max_length=200, default="#")
    btn2_text = models.CharField(max_length=50, default="Book Concierge")
    btn2_link = models.CharField(max_length=200, default="#")
    
    stat1_number = models.CharField(max_length=50, default="120+")
    stat1_label = models.CharField(max_length=50, default="Stores")
    stat2_number = models.CharField(max_length=50, default="30+")
    stat2_label = models.CharField(max_length=50, default="Dining Spots")
    stat3_number = models.CharField(max_length=50, default="4K")
    stat3_label = models.CharField(max_length=50, default="Cinemaplex")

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
    description = models.TextField(default="A cinematic preview of the atmosphere, arrival experience, and curated energy that defines the Magneto Mall story.")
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
    description = models.TextField(default="Get updates on live events, seasonal celebrations, and exclusive experiences at Magneto Mall.")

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
    season = models.CharField(max_length=100, default="Spring season 2026")
    live_text = models.CharField(max_length=100, default="Live · Limited seats")
    eyebrow = models.CharField(max_length=100, default="Festivals & experiences")
    title = models.CharField(max_length=200, default="The city's stage, under our dome")
    lead = models.TextField(default="International-calibre productions, brand-first activations, and family weekends—curated so every visit feels like opening night.")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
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
    title = models.CharField(max_length=200)
    tag = models.CharField(max_length=100)
    event_date = models.DateTimeField(null=True, blank=True)
    description = models.TextField()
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
    tag = models.CharField(max_length=100, default="Signature Amenities")
    title = models.CharField(max_length=200, default="Bespoke Luxury <br /> <span>Services</span>")
    description = models.TextField(default="Elevating your shopping journey with personalized care and seamless convenience. Discover the pinnacle of hospitality at Magneto Mall.")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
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
    eyebrow = models.CharField(max_length=100, default="Since opening")
    pill = models.CharField(max_length=100, default="International · Member ICSC")
    title = models.CharField(max_length=200, default="A destination built for <br /> <span class=\"about-hero-accent\">discerning curiosity</span>")
    lead = models.TextField(default="Magneto Mall unites global retail, elevated dining, and cultural programming in architecture conceived as a contemporary gallery—open, luminous, and unmistakably premium.")
    btn1_text = models.CharField(max_length=50, default="Our story")
    btn1_link = models.CharField(max_length=200, default="#about-intro")
    btn2_text = models.CharField(max_length=50, default="Partner with us")
    btn2_link = models.CharField(max_length=200, default="/contact")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    show_banner_content = models.BooleanField(default=True, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "13. About Hero Section"
        verbose_name_plural = "13. About Hero Section"

    def __str__(self):
        return "About Hero Settings"


# 14. About Page - Metrics
class AboutMetric(models.Model):
    value = models.CharField(max_length=50)
    label = models.CharField(max_length=100)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "14. About Metric"
        verbose_name_plural = "14. About Metrics"

    def __str__(self):
        return f"{self.value} - {self.label}"


# 15. About Page - Split Sections (Intro & Vision)
class AboutSplitSection(models.Model):
    kicker = models.CharField(max_length=100)
    title = models.CharField(max_length=200)
    para1 = models.TextField()
    para2 = models.TextField(blank=True, null=True)
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    is_reverse = models.BooleanField(default=False)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "15. About Split Section"
        verbose_name_plural = "15. About Split Sections"

    def __str__(self):
        return self.title


# 16. About Page - Strip Banner
class AboutStrip(models.Model):
    kicker = models.CharField(max_length=100, default="Experience")
    title = models.CharField(max_length=200, default="Arrive once, stay through the day")
    text = models.TextField(default="Morning coffee on the terrace, midday appointments in private suites, an afternoon exhibition, dinner with skyline views, and a late screening—Magneto is orchestrated so time slows down and every hour has its own texture.")

    class Meta:
        verbose_name = "16. About Strip Banner"
        verbose_name_plural = "16. About Strip Banner"

    def __str__(self):
        return "About Strip Banner Settings"


# 17. About Page - Pillars
class AboutPillar(models.Model):
    title = models.CharField(max_length=200)
    text = models.TextField()
    icon = models.FileField(upload_to='uploads/', blank=True, null=True)
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "17. About Pillar"
        verbose_name_plural = "17. About Pillars"

    def __str__(self):
        return self.title


# 18. About Page - Gallery Images
class AboutGalleryImage(models.Model):
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    alt_text = models.CharField(max_length=200, blank=True, null=True)
    is_tall = models.BooleanField(default=False)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "18. About Gallery Image"
        verbose_name_plural = "18. About Gallery Images"

    def __str__(self):
        return self.alt_text or f"Gallery Image #{self.id}"


# 19. About Page - CTA Banner
class AboutCta(models.Model):
    title = models.CharField(max_length=200, default="Plan your next chapter with us")
    text = models.TextField(default="Leasing, activations, press, and guest services—reach the team that shapes Magneto every day.")
    btn_text = models.CharField(max_length=50, default="Contact concierge")
    btn_link = models.CharField(max_length=200, default="/contact")

    class Meta:
        verbose_name = "19. About CTA Banner"
        verbose_name_plural = "19. About CTA Banner"

    def __str__(self):
        return "About CTA Banner Settings"


# 20. Clubroom Page - Hero
class ClubroomHero(models.Model):
    pill1 = models.CharField(max_length=100, default="Level 5 - After dark")
    pill2 = models.CharField(max_length=100, default="Dress smart - 21+")
    title_prefix = models.CharField(max_length=100, default="Magneto")
    title_glow = models.CharField(max_length=100, default="Club Room")
    lead = models.TextField(default="A nightlife destination with bars, wine rooms, private booths, and a main-floor club designed for late dinners, DJ nights, and bottle service.")
    btn1_text = models.CharField(max_length=100, default="Reserve a table")
    btn1_link = models.CharField(max_length=200, default="/contact")
    btn2_text = models.CharField(max_length=100, default="Tonight's lineup")
    btn2_link = models.CharField(max_length=200, default="#club-featured")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    show_banner_content = models.BooleanField(default=True, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "20. Clubroom Hero"
        verbose_name_plural = "20. Clubroom Hero"

    def __str__(self):
        return "Clubroom Hero Settings"


# 21. Clubroom Page - Marquee Items
class ClubroomMarqueeItem(models.Model):
    text = models.CharField(max_length=100)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "21. Clubroom Marquee Item"
        verbose_name_plural = "21. Clubroom Marquee Items"

    def __str__(self):
        return self.text


# 22. Clubroom Page - Featured Nights Header & Cards
class ClubroomFeaturedHeader(models.Model):
    kicker = models.CharField(max_length=100, default="Featured nights")
    title = models.CharField(max_length=200, default="Experiences that own the weekend")
    lead = models.TextField(default="Programming, service, and sound are treated like part of the venue experience, not a side note.")

    class Meta:
        verbose_name = "22. Clubroom Featured Header"
        verbose_name_plural = "22. Clubroom Featured Header"

    def __str__(self):
        return "Clubroom Featured Header"


class ClubroomFeaturedNight(models.Model):
    title = models.CharField(max_length=200)
    tag = models.CharField(max_length=100)
    description = models.TextField()
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "22. Clubroom Featured Night Card"
        verbose_name_plural = "22. Clubroom Featured Night Cards"

    def __str__(self):
        return self.title


# 23. Clubroom Page - Highlights Header & Cards
class ClubroomHighlightsHeader(models.Model):
    kicker = models.CharField(max_length=100, default="The standard")
    title = models.CharField(max_length=200, default="Drinks, ambience, seating")
    lead = models.TextField(default="Three reasons guests stay longer, book again, and bring a bigger group next time.")

    class Meta:
        verbose_name = "23. Clubroom Highlights Header"
        verbose_name_plural = "23. Clubroom Highlights Header"

    def __str__(self):
        return "Clubroom Highlights Header"


class ClubroomHighlight(models.Model):
    title = models.CharField(max_length=200)
    text = models.TextField()
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "23. Clubroom Highlight Card"
        verbose_name_plural = "23. Clubroom Highlight Cards"

    def __str__(self):
        return self.title


# 24. Clubroom Page - Venue Sections & Items
class ClubroomVenueSection(models.Model):
    kicker = models.CharField(max_length=100)
    title = models.CharField(max_length=200)
    lead = models.TextField()
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "24. Clubroom Venue Section"
        verbose_name_plural = "24. Clubroom Venue Sections"

    def __str__(self):
        return self.title


class ClubroomVenueItem(models.Model):
    section = models.ForeignKey(ClubroomVenueSection, on_delete=models.CASCADE, related_name='items')
    name = models.CharField(max_length=200)
    vibe = models.CharField(max_length=200)
    desc = models.TextField()
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "24. Clubroom Venue Item"
        verbose_name_plural = "24. Clubroom Venue Items"

    def __str__(self):
        return self.name


# 25. Clubroom Page - CTA Banner
class ClubroomCta(models.Model):
    title = models.CharField(max_length=200, default="Buyouts & brand nights")
    text = models.TextField(default="Full-floor takeovers, launch parties, and artist after-events with production, security, and hospitality managed through one Magneto desk.")
    btn_text = models.CharField(max_length=100, default="Plan an event")
    btn_link = models.CharField(max_length=200, default="/contact")

    class Meta:
        verbose_name = "25. Clubroom CTA Banner"
        verbose_name_plural = "25. Clubroom CTA Banner"

    def __str__(self):
        return "Clubroom CTA Banner Settings"


# 26. Offices Page - Hero
class OfficesHero(models.Model):
    kicker = models.CharField(max_length=100, default="Work above the plaza")
    title = models.CharField(max_length=200, default="Offices at Magneto")
    lead = models.TextField(default="Grade-A workspace with strong infrastructure, 24/7 security, and a professional arrival experience designed for modern businesses.")
    btn1_text = models.CharField(max_length=100, default="Schedule a tour")
    btn1_link = models.CharField(max_length=200, default="/contact")
    btn2_text = models.CharField(max_length=100, default="View specifications")
    btn2_link = models.CharField(max_length=200, default="#offices-spec")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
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
    tagline = models.CharField(max_length=100, default="Iconic Boutiques")
    title = models.CharField(max_length=200, default="The Magneto<br /><em>Store</em>")
    description = models.TextField(default="World's most coveted brands under one roof — from haute couture to statement footwear and timeless jewellery. Luxury curated for the discerning few.")
    stat1_num = models.CharField(max_length=50, default="10+")
    stat1_label = models.CharField(max_length=50, default="Brands")
    stat2_num = models.CharField(max_length=50, default="4")
    stat2_label = models.CharField(max_length=50, default="Categories")
    stat3_num = models.CharField(max_length=50, default="3")
    stat3_label = models.CharField(max_length=50, default="Floors")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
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
        ordering = ['order', 'id']
        verbose_name = "32. Store Brand"
        verbose_name_plural = "32. Store Brands"

    def __str__(self):
        return self.name


# 33. Food Zone Page
class FoodZoneHero(models.Model):
    tagline = models.CharField(max_length=100, default="Culinary Experiences")
    title = models.CharField(max_length=200, default="Food &amp; <span>Dining</span>")
    description = models.TextField(default="From casual bites to fine dining — explore Magneto Mall's curated collection of restaurants, cafés, and bars, each offering a distinct culinary journey.")
    image_url = models.FileField(upload_to='uploads/', blank=True, null=True)
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True)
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
        ordering = ['order', 'id']
        verbose_name = "33. Food Zone Restaurant"
        verbose_name_plural = "33. Food Zone Restaurants"

    def __str__(self):
        return self.name


# 34. Fun & Games Page
class FunGamesHero(models.Model):
    kicker = models.CharField(max_length=100, default="Play - Compete - Celebrate")
    title = models.CharField(max_length=200, default="Fun &amp; <span class=\"fun-hero-title-accent\">Games</span>")
    lead = models.TextField(default="A high-energy entertainment deck inside Magneto with arcades, VR missions, boutique bowling, laser games, and esports for families, friends, and parties.")
    btn1_text = models.CharField(max_length=50, default="Book a lane")
    btn1_link = models.CharField(max_length=200, default="/contact")
    btn2_text = models.CharField(max_length=50, default="Explore experiences")
    btn2_link = models.CharField(max_length=200, default="#fun-experiences")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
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
    eyebrow = models.CharField(max_length=100, default="Magneto Cinemas - Level 4")
    title = models.CharField(max_length=200, default="Where every frame feels <em>monumental</em>")
    lead = models.TextField(default="Laser projection, powered recliners, and concierge-calibre service screening international releases day-and-date with major global cities.")
    formats = models.CharField(max_length=200, default="IMAX, 4DX, Dolby Atmos", help_text="Comma-separated formats")
    stat1_num = models.CharField(max_length=50, default="8")
    stat1_label = models.CharField(max_length=50, default="Auditoriums")
    stat2_num = models.CharField(max_length=50, default="4K")
    stat2_label = models.CharField(max_length=50, default="Laser line-up")
    stat3_num = models.CharField(max_length=50, default="24/7")
    stat3_label = models.CharField(max_length=50, default="Online booking")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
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
    season_text = models.CharField(max_length=100, default="Guest relations")
    languages_text = models.CharField(max_length=200, default="UTC−5 · English · Español · 中文")
    eyebrow = models.CharField(max_length=100, default="Contact")
    title = models.CharField(max_length=200, default="Arrive with clarity, <em class=\"contact-hero-accent\">leave with ease</em>")
    lead = models.TextField(default="One address for concierge, leasing, activations, and cinema hospitality. We route every note to the right studio desk—typically within one business day.")
    btn1_text = models.CharField(max_length=100, default="Send a message")
    btn1_link = models.CharField(max_length=200, default="#contact-form")
    btn2_text = models.CharField(max_length=100, default="View map")
    btn2_link = models.CharField(max_length=200, default="#contact-map")
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True, help_text=BANNER_IMAGE_HELP)
    show_banner_content = models.BooleanField(default=True, help_text=BANNER_CONTENT_HELP)

    class Meta:
        verbose_name = "37. Contact Hero"
        verbose_name_plural = "37. Contact Hero"

    def __str__(self):
        return "Contact Page Hero Settings"


class ContactMarqueeItem(models.Model):
    text = models.CharField(max_length=200)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "37. Contact Marquee Item"
        verbose_name_plural = "37. Contact Marquee Items"

    def __str__(self):
        return self.text


class ContactStat(models.Model):
    value = models.CharField(max_length=100)
    label = models.CharField(max_length=100)
    icon_svg = models.TextField(help_text="Raw SVG path code (d attribute) or raw SVG code")
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = "37. Contact Stat"
        verbose_name_plural = "37. Contact Stats"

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
    email = models.CharField(max_length=100, default="info@magnetothemall.com")
    
    map_kicker = models.CharField(max_length=100, default="Arrival")
    map_title = models.CharField(max_length=200, default="Getting here")
    map_lead = models.TextField(default="Preview the district—switch to your preferred maps app on mobile for turn-by-turn routing.")
    map_iframe_src = models.CharField(
        max_length=500,
        default="https://maps.google.com/maps?q=21.2408168,81.6842606&hl=en&z=17&output=embed",
    )

    class Meta:
        verbose_name = "37. Contact Reach Info"
        verbose_name_plural = "37. Contact Reach Info"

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
        verbose_name = "37. Contact Bottom CTA"
        verbose_name_plural = "37. Contact Bottom CTA"

    def __str__(self):
        return "Contact Bottom CTA Settings"


# 38. Privacy Policy Model
# 14. PR & Media Page
class PrMediaHero(models.Model):
    eyebrow = models.CharField(max_length=100, default="Press & media")
    title = models.CharField(
        max_length=200,
        default="Magneto in the <em>spotlight</em>",
    )
    lead = models.TextField(
        default=(
            "Campaigns, press coverage, social highlights, and mall moments "
            "captured for partners and visitors."
        )
    )
    banner_image_url = models.FileField(upload_to="uploads/", blank=True, null=True)
    show_banner_content = models.BooleanField(default=True)
    gallery_kicker = models.CharField(max_length=100, default="Gallery")
    gallery_title = models.CharField(max_length=200, default="Press, campaigns & social")
    gallery_lead = models.TextField(
        default="Screenshots, campaign visuals, and coverage curated by the Magneto team."
    )
    spotlight_kicker = models.CharField(max_length=100, default="Highlights")
    spotlight_title = models.CharField(max_length=200, default="Featured coverage")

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
        ("screenshot", "Screenshot / visual"),
        ("video", "Video still"),
    ]

    title = models.CharField(max_length=200)
    caption = models.TextField(blank=True)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES, default="screenshot")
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

