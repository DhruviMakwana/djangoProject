import StorePage from "@/features/store/ui/StorePage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Luxury Shopping & 120+ Brands",
  description:
    "Explore premium retail at Magneto The Mall — Nike, Adidas, Westside, Lifestyle, Tommy Hilfiger, Nykaa, and international labels across four floors on G.E. Road, Raipur.",
  keywords: ["Magneto Mall stores", "luxury shopping Raipur", "brands G.E. Road", "Lifestyle Raipur"],
  path: "/store",
});

export default function Page() {
  return <StorePage />;
}
