"use client";

import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { hasBannerImages } from "@/shared/utils/bannerDisplay";
import OfficesHeroBanner from "./OfficesHeroBanner";

function isConclaveRow(row) {
  const blob = `${row.kicker || ""} ${row.title || ""} ${row.value || ""}`.toLowerCase();
  return blob.includes("conclave");
}

/** Offices body sections — optional hero + stats/splits/services (embedded on Office & Space). */
export default function OfficesSections({
  hero,
  bannerSlides = [],
  stats = [],
  splits = [],
  operationsHeader,
  services = [],
  cta,
}) {
  const displaySplits = splits
    .filter((sp) => !isConclaveRow(sp))
    .map((sp) => ({
      kicker: sp.kicker,
      title: sp.title,
      para1: sp.para1,
      para2: sp.para2,
      image: resolveImageUrl(sp.img_url || sp.image_url),
      is_reverse: sp.is_reverse,
    }));

  const displayStats = stats.filter((s) => !isConclaveRow(s));

  const hasContent =
    hero ||
    hasBannerImages(hero, bannerSlides) ||
    displayStats.length > 0 ||
    displaySplits.length > 0 ||
    services.length > 0 ||
    cta;

  if (!hasContent) return null;

  return (
    <div className="offices-page offices-page--embedded" id="offices">
      <OfficesHeroBanner hero={hero} bannerSlides={bannerSlides} />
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
              <div
                key={`${sp.title}-${idx}`}
                className={`offices-split ${sp.is_reverse ? "offices-split--reverse" : ""} offices-io`}
              >
                <div className="offices-split-copy">
                  <span className="offices-kicker">{sp.kicker}</span>
                  <h2 id={idx === 0 ? "offices-spec-heading" : undefined}>{sp.title}</h2>
                  <p>{sp.para1}</p>
                  {sp.para2 ? <p>{sp.para2}</p> : null}
                </div>
                <figure className="offices-split-figure">
                  <div className="offices-split-frame">
                    <img src={sp.image} alt="" loading="lazy" width={900} height={600} />
                  </div>
                </figure>
              </div>
            ))}
          </div>
        </section>
      )}

      {services.length > 0 && (
        <section className="offices-services" aria-labelledby="offices-services-heading">
          <div className="offices-container">
            {operationsHeader ? (
              <header className="fun-section-head offices-services-head offices-io">
                <span className="offices-kicker">{operationsHeader.kicker}</span>
                <h2 id="offices-services-heading">{operationsHeader.title}</h2>
                <p>{operationsHeader.lead}</p>
              </header>
            ) : null}
            <div className="offices-services-grid">
              {services.map((s, idx) => (
                <div key={`${s.title}-${idx}`} className="offices-service-pill offices-io">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {cta ? (
        <section className="offices-cta" aria-label="Leasing enquiry">
          <div className="offices-container offices-cta-box offices-io">
            <div>
              <h2>{cta.title}</h2>
              <p>{cta.text}</p>
            </div>
            <a href={cta.btn_link} className="club-btn club-btn--gold">
              {cta.btn_text}
            </a>
          </div>
        </section>
      ) : null}
    </div>
  );
}
