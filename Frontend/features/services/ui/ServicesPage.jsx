"use client";

import React from "react";
import { useServicesData } from "../state/useServicesData";
import "@/styles/academia-public-pages.css";

export default function ServicesPage() {
  const { hero, services, isLoading } = useServicesData();

  if (isLoading) {
    return (
      <div className="loading-screen" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0a0a0a', color: '#d4af37' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: '300', letterSpacing: '2px', textTransform: 'uppercase' }}>Loading Signature Amenities...</div>
      </div>
    );
  }

  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="services-hero-bg" aria-hidden="true" />
        <div className="services-hero-scrim" aria-hidden="true" />
        <div className="services-hero-inner">
          <span className="services-tag">{hero?.tag || "Signature Amenities"}</span>
          <h1 dangerouslySetInnerHTML={{ __html: hero?.title || "Bespoke Luxury <br /> <span>Services</span>" }} />
          <p>{hero?.description || "Elevating your shopping journey with personalized care and seamless convenience. Discover the pinnacle of hospitality at Magneto Mall."}</p>
        </div>
      </section>

      <section className="services-grid">
        {services.map((item) => (
          <div key={item.id} className="service-card">
            {item.icon && (
              <div className="service-icon-box">
                {item.icon.trim().startsWith("<svg") ? (
                  <span dangerouslySetInnerHTML={{ __html: item.icon }} />
                ) : (
                  <img src={item.icon} alt={item.title} className="service-image-icon" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                )}
              </div>
            )}
            <div className="service-info">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
