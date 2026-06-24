"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSiteSettings } from "@/shared/state/SiteSettingsProvider";
import {
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  YouTubeIcon,
} from "@/shared/components/SocialMediaIcons";
import styles from "@/styles/Footer.module.css";

let footerNavPendingScroll = false;

function scrollPageToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function FooterLink({ href, children, ...rest }) {
  const isExternal =
    typeof href === "string" &&
    (href.startsWith("http://") || href.startsWith("https://"));

  const handleClick = () => {
    if (isExternal) return;
    footerNavPendingScroll = true;
    scrollPageToTop();
  };

  return (
    <Link href={href} scroll onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}

export default function Footer() {
  const contact = useSiteSettings();
  const pathname = usePathname();

  useEffect(() => {
    if (!footerNavPendingScroll) return;
    footerNavPendingScroll = false;
    scrollPageToTop();
    requestAnimationFrame(scrollPageToTop);
  }, [pathname]);

  return (
    <footer className={`site-footer ${styles["footer-modern"]}`}>
      <div className={styles["footer-modern-container"]}>

        {/* BRAND & SOCIAL */}
        <div className={styles["footer-brand"]}>
          <div className={styles["brand-logo-container"]}>
            <a href="/" className={styles["brand-lockup"]} aria-label="Avinash Magneto Mall home">
              <img
                src="/brand/logo-mark.png"
                alt="Avinash Magneto Mall"
                className={styles["brand-lockup-logo"]}
                width={56}
                height={56}
              />
            </a>
          </div>
          {contact.tagline ? (
            <p className={styles["brand-desc"]}>{contact.tagline}</p>
          ) : null}
          <address className={styles["footer-contact"]}>
            {contact.address ? <p>{contact.address}</p> : null}
            {contact.phoneDisplay ? (
              <p>
                <a href={`tel:${contact.phoneTel || contact.phone}`}>{contact.phoneDisplay}</a>
              </p>
            ) : null}
            {contact.email ? (
              <p>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            ) : null}
          </address>
          <div className={styles["social-links"]} aria-label="Follow Avinash Magneto The Mall">
            {contact.social?.instagram ? (
              <a
                href={contact.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles["social-icon"]} ${styles["social-icon--insta"]}`}
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
            ) : null}
            {contact.social?.facebook ? (
              <a
                href={contact.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles["social-icon"]} ${styles["social-icon--fb"]}`}
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
            ) : null}
            {contact.social?.youtube ? (
              <a
                href={contact.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles["social-icon"]} ${styles["social-icon--youtube"]}`}
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </a>
            ) : null}
            {contact.googleMapsUrl ? (
              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles["social-icon"]} ${styles["social-icon--map"]}`}
                aria-label="Google Maps"
              >
                <MapPinIcon />
              </a>
            ) : null}
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <div className={styles["footer-nav-grid"]}>
          <div className={styles["nav-col"]}>
            <h4>Explore</h4>
            <FooterLink href="/">Home</FooterLink>
            <FooterLink href="/about">The Mall</FooterLink>
            <FooterLink href="/store">Stores</FooterLink>
            <FooterLink href="/mall-map">Floor Map</FooterLink>
          </div>

          <div className={styles["nav-col"]}>
            <h4>Entertainment</h4>
            <FooterLink href="/fun-games">Fun &amp; Games</FooterLink>
            <FooterLink href="/movies">Movies</FooterLink>
            <FooterLink href="/events">Events</FooterLink>
            <FooterLink href="/clubroom">Office &amp; Space</FooterLink>
          </div>

          <div className={styles["nav-col"]}>
            <h4>Information</h4>
            <FooterLink href="/contact">Contact Us</FooterLink>
            <FooterLink href="/food-zone">Food Zone</FooterLink>
            {contact.googleMapsUrl ? (
              <Link href={contact.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                How to Reach
              </Link>
            ) : null}
          </div>

          <div className={styles["nav-col"]}>
            <h4>Legal</h4>
            <FooterLink href="/privacy">Privacy Policy</FooterLink>
            <FooterLink href="/clubroom#offices">Workspaces</FooterLink>
          </div>
        </div>
      </div>

      {/* COPYRIGHT OVERLAY */}
      <div className={styles["footer-modern-bottom"]}>
        <div className={styles["footer-bottom-content"]}>
          <div>
            <p>{"©"} {new Date().getFullYear()} {contact.copyrightName || contact.name}. All Rights Reserved.</p>
            <p>
              Powered by{" "}
              <a
                href="https://adyant.co.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Adyant Viha
              </a>
            </p>
          </div>
          <div className={styles["bottom-links"]}>
            <FooterLink href="/privacy">Privacy</FooterLink>
            <span className={styles["dot"]}>{"•"}</span>
            <FooterLink href="/contact">Contact</FooterLink>
          </div>
        </div>
      </div>

      {/* Decorative background elements */}
      <div className={`${styles["footer-glow"]} ${styles["glow-1"]}`}></div>
      <div className={`${styles["footer-glow"]} ${styles["glow-2"]}`}></div>
    </footer>
  );
}
