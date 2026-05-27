from django.core.management.base import BaseCommand
from magneto_app.models import MallMapStore

class Command(BaseCommand):
    help = "Seeds initial dynamic data for the Magneto Mall Map Page"

    def handle(self, *args, **kwargs):
        self.stdout.write("Seeding Magneto Mall Map directory data...")

        GROUND = [
            ["Reliance Smart", "Hypermarket", "bag", "Everyday essentials, groceries, and home picks under one roof.", {"zone": "retail", "popular": True}],
            ["Starbucks Reserve", "Café", "coffee", "Signature roasts, reserve brew bar, and a calm lounge setting.", {"zone": "atrium", "popular": True}],
            ["Zudio", "Fashion", "bag", "Trend-led apparel and accessories at sharp prices for the whole family.", {"zone": "retail"}],
            ["MAC Cosmetics", "Beauty", "sparkle", "Pro makeup artistry, cult classics, and limited-edition drops.", {"zone": "beauty"}],
            ["The Body Shop", "Beauty", "spa", "Ethically inspired skincare, body care, and gifting rituals.", {"zone": "beauty"}],
            ["Clinique", "Beauty", "sparkle", "Dermatologist-guided skincare and soft, confident colour.", {"zone": "beauty"}],
            ["Forest Essentials", "Beauty", "spa", "Ayurvedic rituals, artisanal textures, and sensorial wellness.", {"zone": "beauty"}],
            ["Nykaa On Trend", "Beauty", "sparkle", "Discovery edits of viral beauty, fragrance, and self-care.", {"zone": "beauty"}],
            ["Kiko Milano", "Beauty", "sparkle", "Italian colour artistry with runway energy and playful textures.", {"zone": "beauty"}],
            ["Lenskart", "Optical", "watch", "Eyewear styling, blue-light solutions, and express fittings.", {"zone": "retail"}],
            ["Titan Eye+", "Optical", "watch", "Precision optics, sunwear, and trusted aftercare services.", {"zone": "retail"}],
            ["Sunglass Hut", "Accessories", "watch", "Curated designer sunwear with polarised and sport-ready options.", {"zone": "retail"}],
            ["Crocs", "Footwear", "shoe", "Iconic comfort clogs, Jibbitz personalisation, and seasonal colour.", {"zone": "retail"}],
            ["FabIndia", "Lifestyle", "bag", "Heritage textiles, organic wellness, and timeless home accents.", {"zone": "retail"}],
            ["Mothercare", "Kids", "kids", "Newborn essentials, nursery solutions, and trusted parenting brands.", {"zone": "retail"}],
            ["Crossword", "Books", "book", "Bestsellers, stationery, and quiet reads for every age.", {"zone": "retail"}],
            ["Bath & Body Works", "Beauty", "spa", "Fragrance rituals, body care, and seasonal collections.", {"zone": "atrium"}],
            ["Subway", "Dining", "utensils", "Build-your-own subs, fresh salads, and quick, balanced meals.", {"zone": "food"}],
            ["KFC", "Dining", "utensils", "Signature fried chicken, buckets, and bold flavour combos.", {"zone": "food", "popular": True}],
            ["McDonald's", "Dining", "utensils", "World-famous burgers, fries, and family favourites.", {"zone": "food", "popular": True}],
            ["Chaayos", "Dining", "coffee", "Kettle-brewed chai and quick bites in a bright kiosk.", {"zone": "food"}],
            ["Wow! Momo", "Dining", "utensils", "Momos, bowls, and street-style plates for a quick stop.", {"zone": "food"}],
            ["Guest Services Desk", "Services", "bank", "Concierge, gift wrap, mobility support, and mall information.", {"zone": "atrium"}],
            ["Miniso", "Lifestyle", "bag", "Design-led gadgets, plush, and everyday joy at friendly prices.", {"zone": "retail"}],
        ]

        FIRST = [
            ["H&M", "Fashion", "bag", "High-turnover fashion drops with conscious materials and crisp styling.", {"popular": True}],
            ["ZARA", "Fashion", "bag", "European runway pace with sharp tailoring and statement outerwear.", {"popular": True}],
            ["Nike Unite", "Sportswear", "shoe", "Performance footwear, training apparel, and member experiences.", {"popular": True}],
            ["Adidas", "Sportswear", "shoe", "Three-stripe sport style, originals, and sustainable innovations."],
            ["Lifestyle", "Department", "bag", "Multi-brand fashion floor with premium denim, workwear, and casual."],
            ["Mango", "Fashion", "bag", "Mediterranean silhouettes with polished day-to-night dressing."],
            ["Uniqlo", "Fashion", "bag", "LifeWear essentials, heat-tech layers, and refined basics."],
            ["Vero Moda", "Fashion", "bag", "Contemporary womenswear with Nordic minimal lines."],
            ["Levi's", "Denim", "bag", "Iconic denim fits, trucker jackets, and custom hemming."],
            ["Puma", "Sportswear", "shoe", "Track-inspired streetwear and collaborative capsules."],
            ["Skechers", "Footwear", "shoe", "Comfort walking shoes, sport slides, and performance trainers."],
            ["Marks & Spencer", "Fashion", "bag", "British quality across lingerie, workwear, and food hall picks."],
            ["AND", "Womenswear", "bag", "Occasion dressing, modern work sets, and elevated casual."],
            ["U.S. Polo Assn.", "Menswear", "bag", "Preppy classics, polos, and weekend sport silhouettes."],
            ["Forever New", "Womenswear", "bag", "Feminine occasionwear, soft prints, and polished accessories."],
            ["Accessorize", "Accessories", "sparkle", "Jewellery, hair accents, and travel-ready accessories."],
            ["Aldo", "Footwear", "shoe", "Statement heels, dress shoes, and polished everyday pairs."],
            ["Charles & Keith", "Accessories", "bag", "Structured bags, minimalist heels, and refined small leather."],
            ["Westside", "Fashion", "bag", "Contemporary Indian wear, fusion edits, and accessories."],
            ["Celio", "Menswear", "bag", "Parisian casual tailoring with sharp shirting and knits."],
            ["John Players", "Menswear", "bag", "Sharp formals, slim fits, and boardroom-ready layering."],
            ["Bata", "Footwear", "shoe", "School-to-work classics, comfort soles, and seasonal collections."],
            ["Woodland", "Footwear", "shoe", "Outdoor-ready boots, trekking shoes, and rugged casuals."],
            ["Shoppers Stop", "Department", "bag", "Multi-brand fashion, beauty counters, and personal shopping."],
        ]

        SECOND = [
            ["Tanishq", "Jewellery", "sparkle", "Heritage gold, bridal couture, and trusted certification.", {"popular": True}],
            ["CaratLane", "Jewellery", "sparkle", "Contemporary fine jewellery with try-at-home confidence."],
            ["Swarovski", "Jewellery", "sparkle", "Crystal brilliance, gifting suites, and custom engraving."],
            ["Malabar Gold & Diamonds", "Jewellery", "sparkle", "Wedding vaults, diamond suites, and transparent pricing."],
            ["PC Jeweller", "Jewellery", "sparkle", "Bridal sets, solitaires, and festive gold collections."],
            ["Voylla", "Accessories", "sparkle", "Artisan jewellery stories with enamel and tribal accents."],
            ["Giva", "Jewellery", "sparkle", "Silver everyday wear, gifting, and stackable layers."],
            ["Melorra", "Jewellery", "sparkle", "Lightweight gold for workweek and festive moments."],
            ["PNG Jewellers", "Jewellery", "sparkle", "Trusted gold and diamond suites with transparent pricing."],
            ["Tommy Hilfiger", "Menswear", "bag", "Americana prep, tailored chinos, and signature stripes."],
            ["Louis Philippe", "Menswear", "bag", "Boardroom formals, luxe fabrics, and precise tailoring."],
            ["Van Heusen", "Menswear", "bag", "Power dressing, anti-crease shirts, and modern suits."],
            ["Allen Solly", "Menswear", "bag", "Friday dressing, colour-forward shirts, and relaxed tailoring."],
            ["Blackberrys", "Menswear", "bag", "Sharp occasionwear, tuxedo hire, and slim silhouettes."],
            ["Arrow", "Menswear", "bag", "Classic American workwear with wrinkle-free technology."],
            ["Park Avenue", "Menswear", "bag", "Grooming-led menswear with refined fragrance counters."],
            ["ColorPlus", "Menswear", "bag", "Vibrant shirting, chinos, and weekend polos."],
            ["W", "Womenswear", "bag", "Contemporary Indian fusion with artisan prints."],
            ["Biba", "Womenswear", "bag", "Festive kurtas, mix-and-match sets, and heritage palettes."],
            ["W for Woman", "Womenswear", "bag", "Workleisure kurtas, dresses, and soft layering."],
            ["Aurelia", "Womenswear", "bag", "Accessible ethnic wear with modern cuts."],
            ["Mebaz", "Womenswear", "bag", "Occasion sarees, lehengas, and curated bridal edits."],
            ["Soch", "Womenswear", "bag", "Embroidered kurtis, dupattas, and festive coordinates."],
            ["Manyavar", "Menswear", "bag", "Celebration wear, sherwanis, and coordinated family looks."],
        ]

        THIRD = [
            ["PVR Cinemas", "Entertainment", "screen", "Lux recliners, Dolby screens, and gourmet concessions.", {"popular": True}],
            ["INOX", "Entertainment", "screen", "Immersive formats, couples' sofas, and blockbuster premieres."],
            ["Hamleys", "Kids", "kids", "World of toys, demos, and character meet-and-greets."],
            ["First Cry", "Kids", "kids", "Parenting superstore with strollers, feeding, and nursery."],
            ["Timezone", "Games", "game", "Arcade classics, redemption games, and party lanes.", {"popular": True}],
            ["Funcity", "Games", "game", "Family rides, soft play, and weekend tournaments."],
            ["VR Arena", "Entertainment", "game", "Hyper-immersive VR battles and cooperative missions."],
            ["Samsung Experience", "Electronics", "screen", "Galaxy ecosystem, foldables, and smart home demos."],
            ["Croma", "Electronics", "screen", "Appliances, laptops, and installation services."],
            ["Imagine Apple", "Electronics", "screen", "Authorised Apple products, Today-at-style workshops."],
            ["Vijay Sales", "Electronics", "screen", "Value electronics, audio, and kitchen upgrades."],
            ["Reliance Digital", "Electronics", "screen", "Multi-brand tech floor with exchange programs."],
            ["Hamleys Candy", "Confectionery", "kids", "Artisan sweets, pick-n-mix, and gifting jars."],
            ["HDFC Bank", "Banking", "bank", "Retail banking, forex, and priority lounge access."],
            ["Specsmakers", "Optical", "watch", "Digital eye tests, blue-light lenses, and sunwear."],
            ["Kidzania Pop-Up", "Kids", "kids", "Role-play adventures and weekend skill workshops."],
            ["Skechers Kids", "Footwear", "shoe", "Light-up trainers, school shoes, and playground grip."],
            ["Crossword Junior", "Books", "book", "Picture books, STEM kits, and story hours."],
            ["Magneto Box Office", "Services", "bank", "Show tickets, refunds, and loyalty support."],
            ["Customer Care Hub", "Services", "bank", "Feedback, lost & found, and accessibility support."],
            ["FedEx", "Courier", "bag", "Express shipping, packaging, and import support."],
            ["Playstation Zone", "Games", "game", "Console trials, new releases, and accessory bar."],
            ["Flying Machine", "Fashion", "bag", "Denim, streetwear, and youth casual edits."],
            ["Celio Jeans", "Menswear", "bag", "European fits, stretch denim, and weekend shirts."],
        ]

        floors_data = {
            'ground': GROUND,
            'first': FIRST,
            'second': SECOND,
            'third': THIRD,
        }

        # Clear existing to re-seed cleanly if required
        MallMapStore.objects.all().delete()

        count = 0
        for floor_id, stores in floors_data.items():
            for i, row in enumerate(stores):
                name, category, icon, description = row[0], row[1], row[2], row[3]
                extra = row[4] if len(row) > 4 else {}
                
                id_code = f"{floor_id}-{str(i+1).padStart(2, '0') if hasattr(str(i+1), 'padStart') else str(i+1).zfill(2)}"
                
                MallMapStore.objects.create(
                    id_code=id_code,
                    name=name,
                    category=category,
                    icon=icon,
                    description=description,
                    floor_id=floor_id,
                    block_index=i,
                    zone=extra.get('zone', 'shopping'),
                    popular=extra.get('popular', False),
                    order=i
                )
                count += 1
                
        self.stdout.write(self.style.SUCCESS(f"Successfully seeded {count} MallMapStore entries."))
