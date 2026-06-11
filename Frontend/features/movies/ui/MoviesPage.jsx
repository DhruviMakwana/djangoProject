"use client";

import { useEffect, useMemo } from "react";
import { useMoviesData } from "../state/useMoviesData";
import PageImageBanner from "@/shared/components/PageImageBanner";
import HeroBackdrop from "@/shared/components/HeroBackdrop";
import { showBannerContent } from "@/shared/utils/bannerDisplay";
import { PVR_BOOKMYSHOW_URL, PVR_BOOK_LABEL, resolveBookMyShowUrl } from "@/shared/config/pvrCinema";
import { experienceVisual } from "@/shared/utils/movieExperienceIcon";
import BrandPageLoading from "@/shared/components/BrandPageLoading";

function ExperienceIcon({ exp }) {
  const visual = experienceVisual(exp);
  if (visual.type === "mark") {
    return (
      <span className={visual.className} aria-hidden="true">
        {visual.label}
      </span>
    );
  }
  return (
    <span className="movies-exp-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: visual.html }} />
  );
}

function MovieCardArticle({ m, spotlightId }) {
  const anchor = m.id === spotlightId ? `movie-${m.id}-grid` : `movie-${m.id}`;
  return (
    <article className="movie-card movies-io" id={anchor} role="listitem">
      <div className="movie-card-poster">
        <img src={m.poster} alt={`${m.title} poster`} width={640} height={960} loading="lazy" />
        <span className="movie-card-rating">{m.rating}</span>
        <div className="movie-card-glow" aria-hidden="true" />
      </div>
      <div className="movie-card-body">
        <div className="movie-card-meta">
          <span className="movie-card-genre">{m.genre}</span>
          <span className="movie-card-duration">{m.duration}</span>
        </div>
        <h3 className="movie-card-title">{m.title}</h3>
        <p className="movie-card-desc">{m.synopsis}</p>
        <div className="movie-card-cta-row">
          <a
            href={PVR_BOOKMYSHOW_URL}
            className="movie-card-cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            {PVR_BOOK_LABEL}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function MoviesPage() {
  const { hero, experiences, movies, categorySections, marquee, cta, isLoading } = useMoviesData();

  const spotlight = useMemo(() => {
    const pool = movies.filter((m) => m.category === "now-showing");
    return pool.find((m) => m.is_spotlight) ?? pool[0];
  }, [movies]);

  const nowShowingSection = useMemo(
    () => categorySections.find((cat) => cat.slug === "now-showing"),
    [categorySections]
  );

  const nowShowingMovies = useMemo(
    () => movies.filter((m) => m.category === "now-showing"),
    [movies]
  );

  const marqueeItems = useMemo(() => {
    if (marquee?.text) {
      return marquee.text.split(" - ").map((t) => t.trim());
    }
    return [];
  }, [marquee]);

  const bookUrl = resolveBookMyShowUrl(cta?.btn_link);
  const bookLabel = cta?.btn_text || PVR_BOOK_LABEL;

  useEffect(() => {
    if (isLoading) return;

    const nodes = document.querySelectorAll(".movies-io");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Now-showing block is above the fold — show immediately (no scroll-reveal delay)
    document
      .querySelectorAll(
        ".movies-spotlight, .movies-section-head, .movies-category-section, .movies-category-section .movie-card"
      )
      .forEach((el) => el.classList.add("is-visible"));

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.02 }
    );
    nodes.forEach((el) => {
      if (!el.classList.contains("is-visible")) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [isLoading, nowShowingMovies.length, spotlight?.id]);

  const imageOnly = hero && !showBannerContent(hero, true);

  if (isLoading) {
    return <BrandPageLoading label="Loading movies" />;
  }

  return (
    <main className={`movies-page${!hero ? " no-hero" : ""}${imageOnly ? " movies-page--banner-only" : ""}`}>
      {imageOnly ? (
        <PageImageBanner
          pageId="movies"
          hero={hero}
          className="movies-page-banner page-image-banner"
          srHeading={hero.title?.replace(/<[^>]+>/g, " ") || "Magneto Cinemas at Magneto The Mall"}
          alt="Magneto Cinemas at Magneto The Mall, Raipur"
        />
      ) : hero ? (
        <section className="movies-hero" aria-label="Magneto Cinemas">
          <HeroBackdrop hero={hero} className="movies-hero-bg" />
          <div className="movies-hero-vignette" aria-hidden="true" />
          <div className="movies-hero-grain" aria-hidden="true" />
          <div className="movies-hero-inner">
            <div className="movies-hero-top">
              <span className="movies-hero-eyebrow">{hero.eyebrow}</span>
              <div className="movies-hero-badges" aria-label="Screen formats">
                {(hero.formats_list || []).map((f) => (
                  <span key={f} className="movies-hero-badge">
                    {f}
                  </span>
                ))}
              </div>
            </div>
            <h1 className="movies-hero-title" dangerouslySetInnerHTML={{ __html: hero.title }} />
            <p className="movies-hero-lead">{hero.lead}</p>
            <div className="movies-hero-actions">
              <a
                href={bookUrl}
                className="movies-hero-btn primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                {bookLabel}
              </a>
              <a href="#now-showing" className="movies-hero-btn ghost">
                Browse movies
              </a>
            </div>
            <ul className="movies-hero-stats" aria-label="Cinema highlights">
              <li>
                <strong>{hero.stat1_num}</strong>
                <span>{hero.stat1_label}</span>
              </li>
              <li>
                <strong>{hero.stat2_num}</strong>
                <span>{hero.stat2_label}</span>
              </li>
              <li>
                <strong>{hero.stat3_num}</strong>
                <span>{hero.stat3_label}</span>
              </li>
            </ul>
          </div>
        </section>
      ) : null}

      <section className="movies-cinema-notice movies-io" aria-label="Cinema information">
        <div className="movies-container">
          <p className="movies-cinema-notice-text">
            <strong>Cinema Info*</strong> Showtimes change frequently. For the latest schedules and seat
            availability, book directly on{" "}
            <a href={bookUrl} target="_blank" rel="noopener noreferrer">
              BookMyShow — PVR Magneto Mall
            </a>
            . You can also contact{" "}
            <a href="/contact">PVR at Magneto The Mall</a> for assistance.
          </p>
        </div>
      </section>

      <section className="movies-experience movies-io" aria-label="Premium cinema experience">
        <div className="movies-container brand-surface-panel">
          <header className="movies-experience-head">
            <span className="movies-kicker-light">The experience</span>
            <h2 className="movies-experience-title">Designed like a private screening room</h2>
            <p className="movies-experience-lead">
              From arrival to closing credits, every touchpoint is tuned for comfort, clarity, and a sense of occasion.
            </p>
          </header>
          <ul className="movies-experience-grid">
            {experiences.map((exp, idx) => (
              <li key={idx} className="movies-experience-card">
                <ExperienceIcon exp={exp} />
                <h3>{exp.title}</h3>
                <p>{exp.text}</p>
                {exp.title?.toLowerCase().includes("bookmyshow") && (
                  <a
                    href={bookUrl}
                    className="movies-exp-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {bookLabel} →
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="movies-body" id="now-showing">
        <div className="movies-container brand-surface-panel">
          <header className="movies-section-head movies-io">
            <span className="movies-kicker">PVR Magneto Mall</span>
            <h2>Now showing</h2>
            <p>Latest releases currently screening at PVR on the 2nd floor — book tickets on BookMyShow.</p>
          </header>

          {spotlight && (
            <article className="movies-spotlight movies-io" id={`movie-${spotlight.id}`}>
              <div className="movies-spotlight-media">
                <img src={spotlight.poster} alt={`${spotlight.title} poster`} width={640} height={960} />
                <div className="movies-spotlight-scrim" aria-hidden="true" />
                <span className="movies-spotlight-rating">{spotlight.rating}</span>
              </div>
              <div className="movies-spotlight-body">
                <span className="movies-spotlight-tag">{spotlight.genre}</span>
                <h3 className="movies-spotlight-title">{spotlight.title}</h3>
                <p className="movies-spotlight-meta">
                  <span>{spotlight.duration}</span>
                  <span className="movies-spotlight-dot" aria-hidden="true" />
                  <span>PVR Magneto Mall · 2nd Floor</span>
                </p>
                <p className="movies-spotlight-synopsis">{spotlight.synopsis}</p>
                <div className="movies-cta-row">
                  <a
                    href={bookUrl}
                    className="movies-btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {bookLabel}
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>

        {nowShowingMovies.length > 0 && (
          <section
            className="movies-category-section movies-io"
            id="movies-now-showing"
            aria-labelledby="movies-now-showing-heading"
          >
            <div className="movies-container">
              <header className="movies-category-head">
                <span className="movies-category-eyebrow">
                  {nowShowingSection?.eyebrow || "PVR Magneto Mall"}
                </span>
                <h2 id="movies-now-showing-heading">
                  {nowShowingSection?.title || "Latest movies now running"}
                </h2>
                <p className="movies-category-lead">
                  {nowShowingSection?.lead ||
                    "Current releases on all PVR screens — book tickets on BookMyShow."}
                </p>
              </header>
              <div className="movies-category-grid" role="list">
                {nowShowingMovies.map((m) => (
                  <MovieCardArticle key={`now-showing-${m.id}`} m={m} spotlightId={spotlight?.id} />
                ))}
              </div>
            </div>
          </section>
        )}

        {marqueeItems.length > 0 && (
          <section className="movies-marquee movies-io" aria-label="Membership">
            <div className="movies-marquee-inner">
              <p className="movies-marquee-text">
                <span className="movies-marquee-group">
                  {marqueeItems.map((item, idx) => (
                    <span key={idx}>
                      <span>{item}</span>
                      {idx < marqueeItems.length - 1 && <span aria-hidden="true"> - </span>}
                    </span>
                  ))}
                </span>
                <span className="movies-marquee-group" aria-hidden="true">
                  {marqueeItems.map((item, idx) => (
                    <span key={idx}>
                      <span>{item}</span>
                      {idx < marqueeItems.length - 1 && <span aria-hidden="true"> - </span>}
                    </span>
                  ))}
                </span>
              </p>
            </div>
          </section>
        )}

        <div className="movies-container brand-surface-panel">
          {cta && (
            <section className="movies-bottom-cta movies-io" aria-label="Book with concierge">
              <div className="movies-bottom-cta-copy">
                <span className="movies-kicker-dark">{cta.kicker}</span>
                <h2 dangerouslySetInnerHTML={{ __html: cta.title }} />
                <p>{cta.text}</p>
              </div>
              <a
                href={bookUrl}
                className="movies-btn-primary movies-btn-primary--wide"
                target="_blank"
                rel="noopener noreferrer"
              >
                {bookLabel}
              </a>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
