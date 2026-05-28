import "../styles/global.css";
import { Karla, Playfair_Display } from "next/font/google";
import Header from "../shared/layouts/header";
import Footer from "../shared/layouts/footer";
import FloatingActions from "../shared/layouts/FloatingActions";
import MallMapFloating from "../shared/layouts/MallMapFloating";
import LoaderSplash from "../shared/layouts/LoaderSplash";

const karla = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-karla",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
  variable: "--font-playfair",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${karla.className} ${playfair.variable} light-mode`}>
        <LoaderSplash />
        <Header />
        <div className="site-page-shell">{children}</div>
        <FloatingActions />
        <MallMapFloating />
        <Footer />
      </body>
    </html>
  );
}
