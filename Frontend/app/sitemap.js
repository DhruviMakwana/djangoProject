import { PUBLIC_ROUTES, SITE_URL } from "@/shared/seo/siteMetadata";

/** https://www.magnetothemall.com/sitemap.xml */
export default function sitemap() {
  const lastModified = new Date();

  return PUBLIC_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
