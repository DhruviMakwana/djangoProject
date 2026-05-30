import "../styles/global.css";
import { Nunito_Sans } from "next/font/google";
import Header from "../shared/layouts/header";
import Footer from "../shared/layouts/footer";
import FloatingActions from "../shared/layouts/FloatingActions";
import MallMapFloating from "../shared/layouts/MallMapFloating";
import LoaderSplash from "../shared/layouts/LoaderSplash";
import PageTransitionLoader from "../shared/layouts/PageTransitionLoader";
import BrandPageShell from "../shared/layouts/BrandPageShell";

const avenir = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-avenir",
});

export const metadata = {
  title: "Avinash Magneto Mall",
  description: "Magneto Mall — shopping, dining, entertainment & more",
  icons: {
    icon: [
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-64.png", sizes: "64x64", type: "image/png" },
    ],
    apple: [{ url: "/favicon-180.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${avenir.className} ${avenir.variable} light-mode`}>
        <LoaderSplash />
        <PageTransitionLoader />
        <Header />
        <BrandPageShell>{children}</BrandPageShell>
        <FloatingActions />
        <MallMapFloating />
        <Footer />
      </body>
    </html>
  );
}
