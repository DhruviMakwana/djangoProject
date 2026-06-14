export default function ClubShowcaseCard({
  image,
  tag,
  title,
  description,
  ctaLabel,
  ctaHref = "/contact",
  className = "",
}) {
  return (
    <li className={`club-showcase-card club-io ${className}`.trim()}>
      <article className="club-showcase-card__inner">
        {image ? (
          <img
            className="club-showcase-card__img"
            src={image}
            alt=""
            width={1000}
            height={667}
            loading="lazy"
          />
        ) : (
          <div className="club-showcase-card__placeholder" aria-hidden="true" />
        )}
        <div className="club-showcase-card__scrim" aria-hidden="true" />
        <div className="club-showcase-card__frame" aria-hidden="true" />
        <div className="club-showcase-card__content">
          {tag ? <span className="club-showcase-card__tag">{tag}</span> : null}
          <h3 className="club-showcase-card__title">{title}</h3>
          <p className="club-showcase-card__desc">{description}</p>
          {ctaLabel ? (
            <a href={ctaHref} className="club-showcase-card__cta">
              {ctaLabel}
            </a>
          ) : null}
        </div>
      </article>
    </li>
  );
}
