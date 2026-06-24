"use client";

import React from "react";
import { useServicesData } from "../state/useServicesData";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import "@/styles/academia-public-pages.css";
import PageBanner from "@/shared/components/PageBanner";
import ContentOverBanner from "@/shared/components/ContentOverBanner";
import ServicesEnquiryForm from "./ServicesEnquiryForm";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import {
  hasBannerImages,
  shouldUseBannerSlider,
  shouldUseContentOverBanner,
} from "@/shared/utils/bannerDisplay";

function decodePlainText(value) {
  if (!value || typeof value !== "string") return "";
  let current = value;
  for (let i = 0; i < 6; i += 1) {
    const next = current
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'");
    if (next === current) break;
    current = next;
  }
  return current;
}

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

  const showContentHero = shouldUseContentOverBanner(hero, bannerSlides, { contentDefault: true });
  const showBannerSlider =
    hasBannerImages(hero, bannerSlides) &&
    shouldUseBannerSlider(hero, bannerSlides, { contentDefault: true }) &&
    !showContentHero;

  return (
    <main
      className={`services-page${
        showBannerSlider && !showContentHero ? " services-page--banner-only" : ""
      }`}
    >
      {showContentHero ? (
        <ContentOverBanner
          hero={hero}
          className="services-hero"
          bgClassName="services-hero-bg"
          scrimClassName="services-hero-scrim"
          innerClassName="services-hero-inner"
          ariaLabel="Guest services at Avinash Magneto The Mall"
        >
          <span className="services-tag">{decodePlainText(hero?.tag) || "Customer Services"}</span>
          <h1
            dangerouslySetInnerHTML={{
              __html: decodePlainText(hero?.title) || "Guest Services <br> <span>at Magneto</span>",
            }}
          />
          <p>
            {decodePlainText(
              hero?.description ||
                "Premium mall services and amenities for a hassle-free visit."
            )}
          </p>
        </ContentOverBanner>
      ) : showBannerSlider ? (
        <PageBanner
          pageId="services"
          hero={hero}
          bannerSlides={bannerSlides}
          contentDefault={false}
          className="services-page-banner page-image-banner"
          srHeading={hero?.title?.replace(/<[^>]+>/g, " ") || "Guest Services at Avinash Magneto The Mall"}
          alt="Guest services at Avinash Magneto The Mall, Raipur"
        />
      ) : null}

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
                <h3>{decodePlainText(item.title)}</h3>
                <p>{decodePlainText(item.description)}</p>
              </div>
            </div>
          );
        })}
      </section>

      <ServicesEnquiryForm services={services} />
    </main>
  );
}
