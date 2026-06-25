import { resolveHeroBannerUrl } from "@/shared/utils/bannerDisplay";

/**
 * Full-width image-only page banner (no title/text overlay).
 * Image comes from hero.banner_image_url in Django admin only.
 */
export default function PageImageBanner({
  pageId,
  hero,
  alt,
  className,
  srHeading,
}) {
  const src = resolveHeroBannerUrl(hero);
  const bannerClass = className || `${pageId}-page-banner`;

  if (!src) return null;

  return (
    <div className={`${bannerClass} page-image-banner`} aria-label={alt}>
      {srHeading ? <h1 className="sr-only">{srHeading}</h1> : null}
      <img src={src} alt={alt} />
    </div>
  );
}
