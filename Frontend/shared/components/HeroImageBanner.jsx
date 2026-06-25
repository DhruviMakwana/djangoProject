import { resolveHeroBannerUrl, showBannerContent } from "@/shared/utils/bannerDisplay";

/**
 * Full-width CMS banner image. Optional caption block sits above the image
 * when show_banner_content is true in admin (no extra hero sections).
 */
export default function HeroImageBanner({
  pageId,
  hero,
  alt,
  className,
  srHeading,
  defaultShowContent = false,
}) {
  const src = resolveHeroBannerUrl(hero);
  const bannerClass = className || `${pageId}-hero-banner`;
  const withCaption = hero && showBannerContent(hero, defaultShowContent);

  if (!src && !withCaption) return null;

  return (
    <section className={`${pageId}-hero-block page-hero-block`}>
      {srHeading ? <h1 className="sr-only">{srHeading}</h1> : null}
      {withCaption ? (
        <div className={`${pageId}-hero-caption`}>
          {hero.tagline ? <span className={`${pageId}-hero-tag`}>{hero.tagline}</span> : null}
          {hero.title ? (
            <h2
              className={`${pageId}-hero-caption-title`}
              dangerouslySetInnerHTML={{ __html: hero.title }}
            />
          ) : null}
          {hero.description ? <p className={`${pageId}-hero-caption-lead`}>{hero.description}</p> : null}
        </div>
      ) : null}
      {src ? (
        <div className={bannerClass} aria-label={alt}>
          <img src={src} alt={alt} />
        </div>
      ) : null}
    </section>
  );
}
