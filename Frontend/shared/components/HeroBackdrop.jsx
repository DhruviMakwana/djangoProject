import { resolveHeroBannerUrl } from "@/shared/utils/bannerDisplay";

/**
 * CMS hero photo layer (uses banner_image_url from Django admin).
 */
export default function HeroBackdrop({ hero, className = "hero-backdrop" }) {
  const src = resolveHeroBannerUrl(hero);

  return (
    <div className={className} aria-hidden="true" data-has-photo={src ? "true" : "false"}>
      {src ? <img className={`${className}-img`} src={src} alt="" decoding="async" /> : null}
    </div>
  );
}
