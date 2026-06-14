"use client";

import React from "react";
import { useServicesData } from "../state/useServicesData";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import "@/styles/academia-public-pages.css";
import PageImageBanner from "@/shared/components/PageImageBanner";
import { showBannerContent, heroBgStyle } from "@/shared/utils/bannerDisplay";
import ServicesEnquiryForm from "./ServicesEnquiryForm";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

function resolveIconSrc(icon) {
  if (!icon) return null;
  const value = icon.trim();
  if (value.startsWith("<svg")) return null;
  return resolveImageUrl(value);
}

export default function ServicesPage() {
  const { hero, services, isLoading } = useServicesData();
  const showPageLoader = useBrandPageLoading(isLoading);

  if (showPageLoader) {
    return <BrandPageLoading label="Loading services" />;
  }

  const imageOnly = hero && !showBannerContent(hero, true);

  return (
    <main className={`services-page${imageOnly ? " services-page--banner-only" : ""}`}>
      {imageOnly ? (
        <PageImageBanner
          pageId="services"
          hero={hero}
          className="services-page-banner page-image-banner"
          srHeading={hero.title?.replace(/<[^>]+>/g, " ") || "Guest Services at Magneto The Mall"}
          alt="Guest services at Magneto The Mall, Raipur"
        />
      ) : (
        <section className="services-hero">
          <div
            className="services-hero-bg"
            aria-hidden="true"
            style={heroBgStyle(hero)}
          />
          <div className="services-hero-scrim" aria-hidden="true" />
          <div className="services-hero-inner">
            <span className="services-tag">{hero?.tag || "Customer Services"}</span>
            <h1
              dangerouslySetInnerHTML={{
                __html: hero?.title || "Guest Services <br /> <span>at Magneto</span>",
              }}
            />
            <p>
              {hero?.description ||
                "Parking, family care, concierge, and on-call assistance for a seamless visit to Magneto The Mall, Raipur."}
            </p>
          </div>
        </section>
      )}

      <section className="services-grid">
        {services.map((item) => {
          const iconSrc = resolveIconSrc(item.icon);
          const isSvg = item.icon?.trim().startsWith("<svg");

          return (
            <div key={item.id} className="service-card">
              {item.icon ? (
                <div className="service-icon-box">
                  {isSvg ? (
                    <span dangerouslySetInnerHTML={{ __html: item.icon }} />
                  ) : iconSrc ? (
                    <img
                      src={iconSrc}
                      alt=""
                      className="service-image-icon"
                      loading="lazy"
                    />
                  ) : null}
                </div>
              ) : null}
              <div className="service-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          );
        })}
      </section>

      <ServicesEnquiryForm services={services} />
    </main>
  );
}
