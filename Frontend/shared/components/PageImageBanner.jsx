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
  const src = resolveHeroBannerUrl(hero, pageId);
  const bannerClass = className || `${pageId}-page-banner`;

  if (!src) return null;

  return (
    <>
      {srHeading ? <h1 className={`${pageId}-sr-heading`}>{srHeading}</h1> : null}
      <div className={bannerClass} aria-label={alt}>
        <img src={src} alt={alt} />
      </div>
    </>
  );
}
