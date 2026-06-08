import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, DEFAULT_OG_IMAGE, absoluteUrl } from "./siteMetadata";

/** ShoppingCenter + WebSite structured data for Google rich results */
export function getSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ShoppingCenter",
        "@id": `${SITE_URL}/#shoppingcenter`,
        name: SITE_NAME,
        alternateName: ["Magneto The Mall", "Avinash Magneto The Mall"],
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        image: absoluteUrl(DEFAULT_OG_IMAGE),
        telephone: "+91-771-2259301",
        email: "info@magnetothemall.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "NH 53, Great Eastern Rd, Labhandih",
          addressLocality: "Raipur",
          addressRegion: "Chhattisgarh",
          postalCode: "492001",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 21.2408168,
          longitude: 81.6842606,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "11:00",
            closes: "22:00",
          },
        ],
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "PVR Cinemas", value: true },
          { "@type": "LocationFeatureSpecification", name: "Food Court", value: true },
          { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#shoppingcenter` },
        inLanguage: "en-IN",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Avinash Group",
        url: SITE_URL,
        logo: absoluteUrl("/images/store-logos/magneto-the-mall.png"),
        parentOrganization: {
          "@type": "Organization",
          name: "Avinash Group",
        },
      },
    ],
  };
}
