import GalleryImage from "@/shared/components/GalleryImage";

export default function AboutPillarCard({ image, title, description, icon, iconFallback, imageIndex = 0 }) {
  return (
    <li className="about-lux-card about-io">
      <article className="about-lux-card__inner">
        <GalleryImage
          className="about-lux-card__img"
          src={image}
          pool="about"
          index={imageIndex}
          alt={title}
        />
        <div className="about-lux-card__scrim" aria-hidden="true" />
        <div className="about-lux-card__frame" aria-hidden="true" />
        {(icon || iconFallback) && (
          <div className="about-lux-card__icon" aria-hidden="true">
            {icon ? (
              icon.trim().startsWith("<svg") ? (
                <span dangerouslySetInnerHTML={{ __html: icon }} />
              ) : (
                <img src={icon} alt="" />
              )
            ) : (
              iconFallback
            )}
          </div>
        )}
        <div className="about-lux-card__content">
          <h3 className="about-lux-card__title">{title}</h3>
          <p className="about-lux-card__desc">{description}</p>
        </div>
      </article>
    </li>
  );
}
