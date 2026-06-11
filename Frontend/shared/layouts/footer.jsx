// Addition by Om Shrivastava on 09-04-2026
// Reason: Footer links to About and Contact routes

import Link from "next/link";
import { SITE_CONTACT } from "@/shared/config/siteContact";
import {
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  YouTubeIcon,
} from "@/shared/components/SocialMediaIcons";
import styles from "@/styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={`site-footer ${styles["footer-modern"]}`}>
      <div className={styles["footer-modern-container"]}>

        {/* BRAND & SOCIAL */}
        <div className={styles["footer-brand"]}>
          <div className={styles["brand-logo-container"]}>
            <a href="/" className={styles["brand-lockup"]} aria-label="avinash Magneto Mall home">
              <img
                src="/brand/avinash-magneto-logo.png"
                alt="avinash Magneto Mall"
                className={styles["brand-lockup-logo"]}
                width={200}
                height={50}
              />
            </a>
          </div>
          <p className={styles["brand-desc"]}>
            Raipur&apos;s landmark destination for shopping, dining, cinema, and events on G.E. Road.
          </p>
          <address className={styles["footer-contact"]}>
            <p>{SITE_CONTACT.address}</p>
            <p>
              <a href={`tel:${SITE_CONTACT.phoneTel}`}>{SITE_CONTACT.phoneDisplay}</a>
            </p>
            <p>
              <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
            </p>
          </address>
          <div className={styles["social-links"]} aria-label="Follow Magneto The Mall">
            <a
              href={SITE_CONTACT.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles["social-icon"]} ${styles["social-icon--insta"]}`}
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href={SITE_CONTACT.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles["social-icon"]} ${styles["social-icon--fb"]}`}
              aria-label="Facebook"
            >
              <FacebookIcon />
            </a>
            <a
              href={SITE_CONTACT.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles["social-icon"]} ${styles["social-icon--youtube"]}`}
              aria-label="YouTube"
            >
              <YouTubeIcon />
            </a>
            <a
              href={SITE_CONTACT.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles["social-icon"]} ${styles["social-icon--map"]}`}
              aria-label="Google Maps"
            >
              <MapPinIcon />
            </a>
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
            <Link href="/clubroom">Club Room</Link>
          </div>

          <div className={styles["nav-col"]}>
            <h4>Information</h4>
            <Link href="/contact">Contact Us</Link>
            <Link href="/food-zone">Food Zone</Link>
            <Link href={SITE_CONTACT.googleMapsUrl} target="_blank" rel="noopener noreferrer">
              How to Reach
            </Link>
          </div>

          <div className={styles["nav-col"]}>
            <h4>Legal</h4>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/offices">Offices</Link>
          </div>
        </div>
      </div>

      {/* COPYRIGHT OVERLAY */}
      <div className={styles["footer-modern-bottom"]}>
        <div className={styles["footer-bottom-content"]}>
          <p>© {new Date().getFullYear()} Magneto The Mall. All Rights Reserved.</p>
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
