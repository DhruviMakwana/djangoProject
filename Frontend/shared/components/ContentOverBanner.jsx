import HeroBackdrop from "@/shared/components/HeroBackdrop";

/**
 * Full-width CMS banner photo with optional text/content on top.
 * Used when show_banner_content is true (checkbox checked in admin).
 */
export default function ContentOverBanner({
  hero,
  className,
  bgClassName,
  scrimClassName,
  innerClassName,
  ariaLabel,
  children,
}) {
  return (
    <section className={className} aria-label={ariaLabel}>
      <HeroBackdrop hero={hero} className={bgClassName} />
      <div className={scrimClassName} aria-hidden="true" />
      <div className={innerClassName}>{children}</div>
    </section>
  );
}
