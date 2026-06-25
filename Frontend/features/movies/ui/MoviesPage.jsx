"use client";

import { useMemo } from "react";
import { useMoviesData } from "../state/useMoviesData";
import PageBanner from "@/shared/components/PageBanner";
import { hasBannerImages } from "@/shared/utils/bannerDisplay";
import { PVR_BOOKMYSHOW_URL, PVR_BOOK_LABEL, resolveBookMyShowUrl } from "@/shared/config/pvrCinema";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import { useScrollReveal } from "@/shared/hooks/useScrollReveal";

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
  const { hero, bannerSlides, movies, categorySections, marquee, cta, isLoading } = useMoviesData();
  const showPageLoader = useBrandPageLoading(isLoading);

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

  useScrollReveal(".movies-io", !showPageLoader, {
    rootMargin: "0px 0px -4% 0px",
    threshold: 0.02,
    revision: nowShowingMovies.length + (spotlight?.id ?? 0),
    markVisibleImmediately: [
      ".movies-spotlight",
      ".movies-section-head",
      ".movies-category-section",
      ".movies-category-section .movie-card",
    ],
  });

  const bannerOnly = hasBannerImages(hero, bannerSlides);

  if (showPageLoader) {
    return <BrandPageLoading label="Loading movies" />;
  }

  return (
    <main className={`movies-page${!bannerOnly ? " no-hero" : ""}${bannerOnly ? " movies-page--banner-only" : ""}`}>
      {bannerOnly ? (
        <PageBanner
          pageId="movies"
          hero={hero}
          bannerSlides={bannerSlides}
          contentDefault={false}
          className="movies-page-banner"
          srHeading={hero?.title?.replace(/<[^>]+>/g, " ") || "Magneto Cinemas at Avinash Magneto The Mall"}
          alt="Magneto Cinemas at Avinash Magneto The Mall, Raipur"
        />
      ) : null}

      <section className="movies-cinema-notice movies-io" aria-label="Cinema information">
        <div className="movies-container">
          <p className="movies-cinema-notice-text">
            <strong>Cinema Info*</strong> Showtimes change frequently. For the latest schedules and seat
            availability, book directly on{" "}
            <a href={bookUrl} target="_blank" rel="noopener noreferrer">
              BookMyShow — PVR Avinash Magneto Mall
            </a>
            . You can also contact{" "}
            <a href="/contact">PVR at Avinash Magneto The Mall</a> for assistance.
          </p>
        </div>
      </section>

      <div className="movies-body" id="now-showing">
        <div className="movies-container brand-surface-panel">
          <header className="movies-section-head movies-io">
            <span className="movies-kicker">PVR Avinash Magneto Mall</span>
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
                  <span>PVR Avinash Magneto Mall · 2nd Floor</span>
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
                  {nowShowingSection?.eyebrow || "PVR Avinash Magneto Mall"}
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
