"use client";

import React from "react";
import { useServicesData } from "../state/useServicesData";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import "@/styles/academia-public-pages.css";
import PageBanner from "@/shared/components/PageBanner";
import ServicesEnquiryForm from "./ServicesEnquiryForm";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

function resolveIconSrc(icon) {
  if (!icon) return null;
  const value = icon.trim();
  if (value.startsWith("<svg")) return null;
  return resolveImageUrl(value);
}

export default function ServicesPage() {
  const { hero, bannerSlides, services, isLoading } = useServicesData();
  const showPageLoader = useBrandPageLoading(isLoading);

  if (showPageLoader) {
    return <BrandPageLoading label="Loading services" />;
  }

  return (
    <main className={`services-page${hero ? " services-page--banner-only" : ""}`}>
      <PageBanner
        pageId="services"
        hero={hero}
        bannerSlides={bannerSlides}
        contentDefault={true}
        className="services-page-banner page-image-banner"
        srHeading={hero?.title?.replace(/<[^>]+>/g, " ") || "Guest Services at Magneto The Mall"}
        alt="Guest services at Magneto The Mall, Raipur"
        contentOverBanner={{
          className: "services-hero",
          bgClassName: "services-hero-bg",
          scrimClassName: "services-hero-scrim",
          innerClassName: "services-hero-inner",
          children: (
            <>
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
            </>
          ),
        }}
      />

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
