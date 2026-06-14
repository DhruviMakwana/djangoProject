import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

const LANDMARK_TONES = ["teal", "blue", "blue", "purple"];

function AboutHighlightTextCard({ heading, subheading, content, tone }) {
  if (!heading && !subheading && !content) return null;
  return (
    <li className={`about-highlight-card about-highlight-card--${tone} about-io`}>
      <article className="about-highlight-card__inner">
        {subheading ? <span className="about-highlight-card__sub">{subheading}</span> : null}
        {heading ? <h3 className="about-highlight-card__title">{heading}</h3> : null}
        {content ? <p className="about-highlight-card__text">{content}</p> : null}
      </article>
    </li>
  );
}

export default function AboutHighlightBlock({ section }) {
  if (!section) return null;

  const image = resolveImageUrl(section.img_url || section.image_url);
  const cards = (section.cards || []).filter(
    (c) => c.heading || c.subheading || c.content
  );
  const sectionKey = section.key || "landmark";

  if (!section.heading && !section.intro && !image && cards.length === 0) {
    return null;
  }

  return (
    <section
      className={`about-section about-section--highlights about-section--highlights-${sectionKey} about-io`}
      aria-label={section.heading || "Magneto highlights"}
    >
      <div className="about-container">
        {section.heading ? (
          <h2 className="about-highlight-section__heading">{section.heading}</h2>
        ) : null}

        {image && sectionKey !== "landmark" ? (
          <figure className="about-highlight-section__image about-io">
            <img
              src={image}
              alt={section.heading || "Magneto The Mall"}
              loading="lazy"
            />
          </figure>
        ) : null}

        {section.intro ? (
          <p
            className={`about-highlight-section__intro about-io${
              sectionKey === "growth" ? " about-highlight-section__intro--plain" : ""
            }`}
          >
            {section.intro}
          </p>
        ) : null}

        {cards.length > 0 ? (
          <ul className={`about-highlight-cards about-highlight-cards--${sectionKey}`}>
            {cards.map((card, index) => {
              const tone =
                sectionKey === "growth"
                  ? "growth"
                  : LANDMARK_TONES[index % LANDMARK_TONES.length];
              return (
                <AboutHighlightTextCard
                  key={card.id}
                  heading={card.heading}
                  subheading={card.subheading}
                  content={card.content}
                  tone={tone}
                />
              );
            })}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
