"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import "@/styles/layout.css";

function isNavActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function navLinkClass(pathname, href) {
  return isNavActive(pathname, href) ? "is-active" : "";
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className={`header-glass ${scrolled ? "scrolled" : ""} ${menuOpen ? "menu-active" : ""}`}>
      <div className="nav-container">

        {/* LEFT (Desktop) */}
        <div className="nav-left">
          <a href="/" className={navLinkClass(pathname, "/")}>The Mall</a>
          <a href="/store" className={navLinkClass(pathname, "/store")}>Store</a>
          <a href="/food-zone" className={navLinkClass(pathname, "/food-zone")}>Food Zone</a>
          <a href="/fun-games" className={navLinkClass(pathname, "/fun-games")}>Fun &amp; Games</a>
          <a href="/movies" className={navLinkClass(pathname, "/movies")}>Movie </a>
        </div>

        {/* CENTER LOGO — Corporate Identity Guidelines: mark + wordmark, Avenir Black */}
        <div className="nav-center">
          <a href="/" className="brand-lockup" aria-label="avinash Magneto Mall home">
            <img
              src="/brand/avinash-magneto-logo.png"
              alt="avinash Magneto Mall"
              className="brand-lockup__logo"
              width={220}
              height={56}
            />
          </a>
        </div>

        {/* RIGHT (Desktop) */}
        <div className="nav-right">
          <a href="/events" className={navLinkClass(pathname, "/events")}>Event</a>
          <a href="/clubroom" className={navLinkClass(pathname, "/clubroom")}>Clubroom</a>
          <a href="/offices" className={navLinkClass(pathname, "/offices")}>Offices</a>
          <a href="/services" className={navLinkClass(pathname, "/services")}>Services</a>
          <a href="/about" className={navLinkClass(pathname, "/about")}>About Us</a>
        </div>

        {/* HAMBURGER BUTTON */}
        <button className={`hamburger ${menuOpen ? "open" : ""}`} onClick={toggleMenu} aria-label="Toggle Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>

      {/* MOBILE MENU OVERLAY */}
      <div className={`mobile-nav-overlay ${menuOpen ? "visible" : ""}`}>
        <nav className="mobile-links">
          <a href="/" className={navLinkClass(pathname, "/")} onClick={toggleMenu}>The Mall</a>
          <a href="/store" className={navLinkClass(pathname, "/store")} onClick={toggleMenu}>Store</a>
          <a href="/food-zone" className={navLinkClass(pathname, "/food-zone")} onClick={toggleMenu}>Food Zone</a>
          <a href="/fun-games" className={navLinkClass(pathname, "/fun-games")} onClick={toggleMenu}>Fun & Games</a>
          <a href="/movies" className={navLinkClass(pathname, "/movies")} onClick={toggleMenu}>Movie</a>
          <a href="/events" className={navLinkClass(pathname, "/events")} onClick={toggleMenu}>Event</a>
          <a href="/clubroom" className={navLinkClass(pathname, "/clubroom")} onClick={toggleMenu}>Clubroom</a>
          <a href="/offices" className={navLinkClass(pathname, "/offices")} onClick={toggleMenu}>Offices</a>
          <a href="/services" className={navLinkClass(pathname, "/services")} onClick={toggleMenu}>Services</a>
          <a href="/about" className={navLinkClass(pathname, "/about")} onClick={toggleMenu}>About Us</a>
        </nav>
      </div>
    </header>
  );
}
