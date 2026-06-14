/** Partnership card — light panel with brand photo + copy (not dark overlay showcase). */
export default function BrandCollabCard({ image, title, description, className = "" }) {
  return (
    <li className={`brand-collab-card club-io ${className}`.trim()}>
      <article className="brand-collab-card__inner">
        <div className="brand-collab-card__media">
          {image ? (
            <img src={image} alt={title || "Brand partnership"} loading="lazy" />
          ) : (
            <div className="brand-collab-card__placeholder" aria-hidden="true" />
          )}
        </div>
        <div className="brand-collab-card__body">
          {title ? <h3 className="brand-collab-card__title">{title}</h3> : null}
          {description ? <p className="brand-collab-card__desc">{description}</p> : null}
        </div>
      </article>
    </li>
  );
}
