import AboutPage from "@/features/about/ui/AboutPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "About Us — Pride of Raipur",
  description:
    "Avinash Magneto The Mall — Central India's landmark destination with grand architecture, 120+ brands, PVR Cinemas, and a vision to redefine retail on G.E. Road, Raipur.",
  keywords: ["about Magneto Mall", "Avinash Group Raipur", "mall architecture"],
  path: "/about",
});

export default function Page() {
  return <AboutPage />;
}
