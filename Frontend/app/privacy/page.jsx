"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "./privacy.css";

export default function PrivacyPage() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:8000/api/privacy-policy/")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch privacy policy");
        }
        return res.json();
      })
      .then((data) => {
        setData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching privacy policy data:", err);
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <div className="privacy-loading-screen">
        <div className="privacy-loader">
          <div className="privacy-spinner"></div>
          <div className="privacy-loading-text">Retrieving Privacy Policy...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="privacy-error-screen">
        <div className="privacy-error-card">
          <h2>Access Error</h2>
          <p>We were unable to load the privacy policy at this time. Please try again later.</p>
          <Link href="/" className="privacy-btn-back">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  const title = data?.title || "Privacy Policy";
  const content = data?.description || "<p>No privacy policy content available.</p>";
  const lastUpdated = data?.updated_at ? new Date(data.updated_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }) : null;

  return (
    <main className="privacy-page-container">
      {/* Background visual accents */}
      <div className="privacy-bg-glow glow-top" aria-hidden="true" />
      <div className="privacy-bg-glow glow-bottom" aria-hidden="true" />

      <div className="privacy-content-wrapper">
        {/* Navigation / Header */}
        <div className="privacy-header-nav">
          <Link href="/" className="privacy-back-link">
            <span className="arrow">←</span> Return to Destination
          </Link>
          {lastUpdated && (
            <span className="last-updated">Last Updated: {lastUpdated}</span>
          )}
        </div>

        {/* Hero title */}
        <header className="privacy-hero">
          <span className="privacy-eyebrow">Legal Document</span>
          <h1 className="privacy-title">{title}</h1>
          <div className="privacy-divider" />
        </header>

        {/* Glassmorphic Document Card */}
        <article className="privacy-card">
          <div 
            className="privacy-dynamic-content"
            dangerouslySetInnerHTML={{ __html: content }} 
          />
        </article>

        {/* Footer actions */}
        <div className="privacy-actions">
          <p className="privacy-disclaimer">
            If you have questions regarding this document or our privacy practices, please contact our Guest Services desk.
          </p>
          <Link href="/contact" className="privacy-contact-btn">
            Contact Concierge
          </Link>
        </div>
      </div>
    </main>
  );
}
