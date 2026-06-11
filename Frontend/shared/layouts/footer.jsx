"use client";

import Link from "next/link";
import { useSiteSettings } from "@/shared/state/SiteSettingsProvider";
import {
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  YouTubeIcon,
} from "@/shared/components/SocialMediaIcons";
import styles from "@/styles/Footer.module.css";

export default function Footer() {
  const contact = useSiteSettings();

  return (
    <footer className={`site-footer ${styles["footer-modern"]}`}>
      <div className={styles["footer-modern-container"]}>

        {/* BRAND & SOCIAL */}
        <div className={styles["footer-brand"]}>
          <div className={styles["brand-logo-container"]}>
            <a href="/" className={styles["brand-lockup"]} aria-label="avinash Magneto Mall home">
              <img
                src="/brand/logo-mark.png"
                alt="avinash Magneto Mall"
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
          <div className={styles["social-links"]} aria-label="Follow Magneto The Mall">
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
            <Link href="/">Home</Link>
            <Link href="/about">The Mall</Link>
            <Link href="/store">Stores</Link>
            <Link href="/mall-map">Floor Map</Link>
          </div>

          <div className={styles["nav-col"]}>
            <h4>Entertainment</h4>
            <Link href="/fun-games">Fun &amp; Games</Link>
            <Link href="/movies">Movies</Link>
            <Link href="/events">Events</Link>
            <Link href="/clubroom">Office &amp; Space</Link>
          </div>

          <div className={styles["nav-col"]}>
            <h4>Information</h4>
            <Link href="/contact">Contact Us</Link>
            <Link href="/food-zone">Food Zone</Link>
            {contact.googleMapsUrl ? (
              <Link href={contact.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                How to Reach
              </Link>
            ) : null}
          </div>

          <div className={styles["nav-col"]}>
            <h4>Legal</h4>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/clubroom#offices">Workspaces</Link>
          </div>
        </div>
      </div>

      {/* COPYRIGHT OVERLAY */}
      <div className={styles["footer-modern-bottom"]}>
        <div className={styles["footer-bottom-content"]}>
          <p>© {new Date().getFullYear()} {contact.copyrightName || contact.name}. All Rights Reserved.</p>
          <div className={styles["bottom-links"]}>
            <Link href="/privacy">Privacy</Link>
            <span className={styles["dot"]}>•</span>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>

      {/* Decorative background elements */}
      <div className={`${styles["footer-glow"]} ${styles["glow-1"]}`}></div>
      <div className={`${styles["footer-glow"]} ${styles["glow-2"]}`}></div>
    </footer>
  );
}
