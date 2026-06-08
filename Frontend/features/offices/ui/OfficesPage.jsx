"use client";

import { useEffect } from "react";
import { useOfficesData } from "../state/useOfficesData";
import BrandPageLoading from "@/shared/components/BrandPageLoading";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { pickGalleryImage } from "@/shared/config/galleryImages";
import PageImageBanner from "@/shared/components/PageImageBanner";
import ContentOverBanner from "@/shared/components/ContentOverBanner";
import { showBannerContent } from "@/shared/utils/bannerDisplay";

export default function OfficesPage() {
  const {
    hero,
    stats,
    splits,
    operationsHeader,
    services,
    inventoryHeader,
    suites,
    cta,
    isLoading
  } = useOfficesData();

  useEffect(() => {
    if (isLoading) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll(".offices-io");
    if (reduced) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.07 }
    );
    nodes.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [isLoading]);

  if (isLoading) {
    return <BrandPageLoading label="Loading offices" />;
  }

  const displayHero = hero;
  const displayStats = stats || [];
  const displaySplits = splits ? splits.map((sp, idx) => ({
    kicker: sp.kicker,
    title: sp.title,
    para1: sp.para1,
    para2: sp.para2,
    image: resolveImageUrl(sp.img_url || sp.image_url, "offices", idx) || pickGalleryImage("offices", idx),
    is_reverse: sp.is_reverse
  })) : [];
  const displayOperationsHeader = operationsHeader;
  const displayServices = services || [];
  const displayInventoryHeader = inventoryHeader;
  const displaySuites = suites ? suites.map((s, idx) => ({
    title: s.title,
    text: s.text,
    image: resolveImageUrl(s.img_url || s.image_url, "offices", idx) || pickGalleryImage("offices", idx + 1),
  })) : [];
  const displayCta = cta;

  const imageOnly = displayHero && !showBannerContent(displayHero, false);

  return (
    <main className={`offices-page${imageOnly ? " offices-page--banner-only" : ""}`}>
      {imageOnly ? (
        <PageImageBanner
          pageId="offices"
          hero={displayHero}
          className="offices-page-banner"
          srHeading={displayHero.title || "Magneto Offices & Workspaces, Raipur"}
          alt="Magneto Offices and workspaces at Magneto The Mall, Raipur"
        />
      ) : displayHero ? (
        <ContentOverBanner
          hero={displayHero}
          className="offices-hero"
          bgClassName="offices-hero-bg"
          scrimClassName="offices-hero-scrim"
          innerClassName="offices-hero-inner offices-container"
          ariaLabel="Magneto Offices"
        >
          <span className="offices-kicker">{displayHero.kicker}</span>
          <h1 className="offices-hero-title">{displayHero.title}</h1>
          <p className="offices-hero-lead">{displayHero.lead}</p>
          <div className="offices-hero-actions">
            {displayHero.btn1_text && (
              <a href={displayHero.btn1_link} className="offices-btn offices-btn--primary">
                {displayHero.btn1_text}
              </a>
            )}
            {displayHero.btn2_text && (
              <a href={displayHero.btn2_link} className="offices-btn offices-btn--ghost">
                {displayHero.btn2_text}
              </a>
            )}
          </div>
        </ContentOverBanner>
      ) : null}

      {displayStats.length > 0 && (
        <section className="offices-stats" aria-label="Office highlights">
          <div className="offices-container">
            <ul className="offices-stats-grid offices-io">
              {displayStats.map((s, idx) => (
                <li key={`${s.label}-${idx}`} className="offices-stat">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {displaySplits.length > 0 && (
        <section className="offices-section" id="offices-spec" aria-labelledby="offices-spec-heading">
          <div className="offices-container">
            {displaySplits.map((sp, idx) => (
              <div key={`${sp.title}-${idx}`} className={`offices-split ${sp.is_reverse ? "offices-split--reverse" : ""} offices-io`}>
                <div className="offices-split-copy">
                  <span className="offices-kicker">{sp.kicker}</span>
                  <h2 id={idx === 0 ? "offices-spec-heading" : undefined}>{sp.title}</h2>
                  <p>{sp.para1}</p>
                  {sp.para2 && <p>{sp.para2}</p>}
                </div>
                <figure className="offices-split-figure">
                  <div className="offices-split-frame">
                    <img
                      src={sp.image}
                      alt=""
                      loading="lazy"
                      width={900}
                      height={600}
                    />
                  </div>
                </figure>
              </div>
            ))}
          </div>
        </section>
      )}

      {displayServices.length > 0 && (
        <section className="offices-services" aria-labelledby="offices-services-heading">
          <div className="offices-container">
            {displayOperationsHeader && (
              <header className="fun-section-head offices-services-head offices-io">
                <span className="offices-kicker">{displayOperationsHeader.kicker}</span>
                <h2 id="offices-services-heading">{displayOperationsHeader.title}</h2>
                <p>{displayOperationsHeader.lead}</p>
              </header>
            )}
            <div className="offices-services-grid">
              {displayServices.map((s, idx) => (
                <div key={`${s.title}-${idx}`} className="offices-service-pill offices-io">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {displaySuites.length > 0 && (
        <section className="offices-section" aria-labelledby="offices-suites-heading">
          <div className="offices-container">
            {displayInventoryHeader && (
              <header className="fun-section-head offices-io">
                <span className="offices-kicker">{displayInventoryHeader.kicker}</span>
                <h2 id="offices-suites-heading">{displayInventoryHeader.title}</h2>
                <p>{displayInventoryHeader.lead}</p>
              </header>
            )}
            <ul className="offices-feature-grid">
              {displaySuites.map((s, idx) => (
                <li key={`${s.title}-${idx}`} className="offices-feature-card offices-io">
                  <div className="offices-feature-media">
                    <img src={s.image} alt="" width={800} height={600} loading="lazy" />
                  </div>
                  <div className="offices-feature-body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {displayCta && (
        <section className="offices-cta" aria-label="Leasing enquiry">
          <div className="offices-container offices-cta-box offices-io">
            <div>
              <h2>{displayCta.title}</h2>
              <p>{displayCta.text}</p>
            </div>
            <a href={displayCta.btn_link} className="offices-btn offices-btn--primary">
              {displayCta.btn_text}
            </a>
          </div>
        </section>
      )}
    </main>
  );
}
