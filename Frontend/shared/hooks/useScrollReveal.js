import { useEffect } from "react";

/**
 * Attach IntersectionObserver scroll-reveal after page content is mounted.
 * Pass `ready` when the loader has finished (e.g. !showPageLoader).
 */
export function useScrollReveal(selector, ready, options = {}) {
  const {
    rootMargin = "0px 0px -8% 0px",
    threshold = 0.07,
    markVisibleImmediately = [],
    revision = 0,
  } = options;

  useEffect(() => {
    if (!ready) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    markVisibleImmediately.forEach((immediateSelector) => {
      document.querySelectorAll(immediateSelector).forEach((el) => {
        el.classList.add("is-visible");
      });
    });

    const nodes = document.querySelectorAll(selector);
    if (!nodes.length) return;

    if (reduced) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin, threshold }
    );

    nodes.forEach((el) => {
      if (!el.classList.contains("is-visible")) obs.observe(el);
    });

    return () => obs.disconnect();
  }, [selector, ready, rootMargin, threshold, revision, markVisibleImmediately.join("|")]);
}
