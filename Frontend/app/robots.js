import { SITE_URL } from "@/shared/seo/siteMetadata";

/** https://www.magnetothemall.com/robots.txt */
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
