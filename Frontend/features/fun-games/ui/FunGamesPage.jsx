"use client";

import { useEffect } from "react";
import { useFunGamesData } from "../state/useFunGamesData";
import BrandPageLoading from "@/shared/components/BrandPageLoading";
import PageImageBanner from "@/shared/components/PageImageBanner";
import ContentOverBanner from "@/shared/components/ContentOverBanner";
import { showBannerContent } from "@/shared/utils/bannerDisplay";

export default function FunGamesPage() {
  const { hero, stats, banner, features, story, passes, cta, isLoading } = useFunGamesData();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll(".fun-io");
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
  }, [isLoading]); // Re-run intersection observer if content finishes loading

  if (isLoading) {
    return <BrandPageLoading label="Loading fun and games" />;
  }

  const imageOnly = hero && !showBannerContent(hero, false);

  return (
    <main className={`fun-page ${!hero ? "no-hero" : ""}${imageOnly ? " fun-page--banner-only" : ""}`}>
      {imageOnly ? (
        <PageImageBanner
          pageId="fun"
          hero={hero}
          className="fun-page-banner"
          srHeading={hero.title?.replace(/<[^>]+>/g, " ") || "Fun and Games at Magneto The Mall"}
          alt="Fun and Games at Magneto The Mall, Raipur"
        />
      ) : hero ? (
        <ContentOverBanner
          hero={hero}
          className="fun-hero"
          bgClassName="fun-hero-bg"
          scrimClassName="fun-hero-scrim"
          innerClassName="fun-hero-inner fun-container"
          ariaLabel="Fun and Games at Magneto"
        >
          <span className="fun-kicker">{hero.kicker}</span>
          <h1 className="fun-hero-title" dangerouslySetInnerHTML={{ __html: hero.title }} />
          <p className="fun-hero-lead">{hero.lead}</p>
          <div className="fun-hero-actions">
            {hero.btn1_text && (
              <a href={hero.btn1_link} className="fun-btn fun-btn--gold">{hero.btn1_text}</a>
            )}
            {hero.btn2_text && (
              <a href={hero.btn2_link} className="fun-btn fun-btn--outline">{hero.btn2_text}</a>
            )}
          </div>
        </ContentOverBanner>
      ) : null}

      {stats && stats.length > 0 && (
        <section className="fun-stats-strip" aria-label="Fun and Games at a glance">
          <ul className="fun-stats-inner">
            {stats.map((s) => (
              <li key={s.label} className="fun-stat-block fun-stat-card">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {banner && (
        <section className="fun-intro fun-io" aria-labelledby="fun-intro-heading">
          <div className="fun-container">
            <header className="fun-intro-head">
              <span className="fun-kicker">{banner.kicker}</span>
              <h2 id="fun-intro-heading" dangerouslySetInnerHTML={{ __html: banner.title }} />
              <p>{banner.description}</p>
            </header>
            <ul className="fun-perk-grid">
              <li className="fun-perk-card">
                <span className="fun-perk-icon" aria-hidden="true">🎮</span>
                <h3>All-ages play</h3>
                <p>Timezone arcade, Jumpy, and Kool Kidz — toddlers to teens on one gaming deck.</p>
              </li>
              <li className="fun-perk-card">
                <span className="fun-perk-icon" aria-hidden="true">🛍️</span>
                <h3>Shop · Dine · Play</h3>
                <p>Retail, food court, and fun under one roof — no extra trip across town.</p>
              </li>
              <li className="fun-perk-card">
                <span className="fun-perk-icon" aria-hidden="true">🎉</span>
                <h3>Parties &amp; groups</h3>
                <p>Birthday bashes, school outings, and family weekends with dedicated party lanes.</p>
              </li>
              <li className="fun-perk-card">
                <span className="fun-perk-icon" aria-hidden="true">📍</span>
                <h3>Easy to find</h3>
                <p>Enter via Grand Plaza escalators or the east parking bridge — strollers welcome.</p>
              </li>
            </ul>
          </div>
        </section>
      )}

      {features && features.length > 0 && (
        <section className="fun-section" id="fun-experiences" aria-labelledby="fun-exp-heading">
          <div className="fun-container">
            <header className="fun-section-head fun-io">
              <span className="fun-kicker">Experiences</span>
              <h2 id="fun-exp-heading">Attractions you can mix in one visit</h2>
              <p>
                Every experience below has its own trained team, sound cap, and cleaning cadence. Swap wristbands at the central desk and keep one tab for
                the group.
              </p>
            </header>
            <ul className="fun-grid fun-grid--3">
              {features.map((f) => (
                <li key={f.title} className="fun-card fun-io">
                  <div className="fun-card-media">
                    <img src={f.image} alt={f.title} width={960} height={600} loading="lazy" />
                  </div>
                  <div className="fun-card-body">
                    <span className="fun-card-tag">{f.tag}</span>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {story && (
        <section className="fun-section" aria-labelledby="fun-host-heading">
          <div className="fun-container">
            <div className="fun-story-split fun-io">
              <div className="fun-story-media">
                <img src={story.image_url} alt="Fun and Games entertainment deck at Magneto" width={1200} height={700} loading="lazy" />
              </div>
              <div className="fun-story-body">
                <span className="fun-kicker">{story.kicker}</span>
                <h2 id="fun-host-heading">{story.title}</h2>
                <p>{story.text1}</p>
                <p>{story.text2}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {passes && passes.length > 0 && (
        <section className="fun-section fun-section--muted" aria-labelledby="fun-pass-heading">
          <div className="fun-container">
            <header className="fun-section-head fun-io">
              <span className="fun-kicker">Passes</span>
              <h2 id="fun-pass-heading">Magneto Play Circle</h2>
              <p>
                Reloadable wristbands, sibling bundles, and school-holiday passports. Credits work across arcade, VR, bowling, laser, and redemption with one
                statement.
              </p>
            </header>
            <ul className="fun-pass-grid">
              {passes.map((p) => (
                <li key={p.title} className="fun-pass-card fun-io">
                  <span className="fun-card-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {cta && (
        <section className="fun-cta" aria-label="Plan a celebration">
          <div className="fun-container fun-cta-inner fun-io">
            <div>
              <h2 dangerouslySetInnerHTML={{ __html: cta.title }} />
              <p>{cta.text}</p>
            </div>
            <a href={cta.btn_link} className="fun-btn fun-btn--primary">
              {cta.btn_text}
            </a>
          </div>
        </section>
      )}
    </main>
  );
}
