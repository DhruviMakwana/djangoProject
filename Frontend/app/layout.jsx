import "../styles/global.css";
import { Nunito_Sans } from "next/font/google";
import Header from "../shared/layouts/header";
import Footer from "../shared/layouts/footer";
import FloatingActions from "../shared/layouts/FloatingActions";
import MallMapFloating from "../shared/layouts/MallMapFloating";
import BrandPageShell from "../shared/layouts/BrandPageShell";
import ClientLayoutChrome from "../shared/layouts/ClientLayoutChrome";
import { SiteSettingsProvider } from "../shared/state/SiteSettingsProvider";
import { rootMetadata } from "../shared/seo/siteMetadata";
import { getSiteJsonLd } from "../shared/seo/structuredData";

const avenir = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-avenir",
});

export const metadata = rootMetadata;
export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export default function RootLayout({ children }) {
  const jsonLd = getSiteJsonLd();

  return (
    <html lang="en-IN">
      <head />
      <body className={`${avenir.className} ${avenir.variable} light-mode`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteSettingsProvider>
          <ClientLayoutChrome />
          <Header />
          <BrandPageShell>{children}</BrandPageShell>
          <FloatingActions />
          <MallMapFloating />
          <Footer />
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
