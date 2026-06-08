"use client";
import { useEffect, useState } from "react";
import "@/styles/layout.css";

export default function Header() {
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
          <a href="/">The Mall</a>
          <a href="/store">Store</a>
          <a href="/food-zone">Food Zone</a>
          <a href="/fun-games">Fun &amp; Games</a>
          <a href="/movies">Movie </a>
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
          
          <a href="/events">Event</a>
          <a href="/clubroom">Clubroom</a>
          <a href="/offices">Offices</a>
          <a href="/services">Services</a>
          <a href="/about">About Us</a>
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
          <a href="/" onClick={toggleMenu}>The Mall</a>
          <a href="/store" onClick={toggleMenu}>Store</a>
          <a href="/food-zone" onClick={toggleMenu}>Food Zone</a>
          <a href="/fun-games" onClick={toggleMenu}>Fun & Games</a>
          <a href="/movies" onClick={toggleMenu}>Movie</a>
          <a href="/events" onClick={toggleMenu}>Event</a>
          <a href="/clubroom" onClick={toggleMenu}>Clubroom</a>
          <a href="/offices" onClick={toggleMenu}>Offices</a>
          <a href="/services" onClick={toggleMenu}>Services</a>
          <a href="/about" onClick={toggleMenu}>About Us</a>
        </nav>
      </div>
    </header>
  );
}
