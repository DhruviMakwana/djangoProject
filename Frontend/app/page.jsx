import HomePage from "@/features/home/ui/HomePage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Shopping, Dining & PVR Cinemas",
  description:
    "Discover Central India's international mall — 120+ premium brands, a 30,000 sq ft food court, PVR Cinemas, events, and family fun on G.E. Road, Raipur. Open daily 11 AM – 10 PM.",
  keywords: ["Central India mall", "luxury shopping Raipur", "Magneto events"],
  path: "/",
  ogImage: "/brand/avinash-magneto-logo.png",
});

export default function Page() {
  return <HomePage />;
}
