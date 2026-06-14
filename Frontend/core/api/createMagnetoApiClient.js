/**
 * Magneto Mall API client.
 * @param {{
 *   baseUrl: string,
 * }} opts
 */
export function createMagnetoApiClient(opts) {
  const { baseUrl } = opts;
  const apiBaseUrl = baseUrl.replace(/\/$/, "");

  async function readResponseBodyAsJson(response) {
    const text = await response.text();
    if (!text) return {};
    try {
      return JSON.parse(text);
    } catch {
      throw new Error("Invalid JSON from API");
    }
  }

  async function parseJsonResponseOrThrow(response) {
    if (response.status === 204) return undefined;
    const parsedBody = await readResponseBodyAsJson(response);
    if (!response.ok) {
      if (parsedBody.detail) {
        throw new Error(
          typeof parsedBody.detail === "string"
            ? parsedBody.detail
            : JSON.stringify(parsedBody.detail)
        );
      }
      if (parsedBody.error) {
        throw new Error(
          typeof parsedBody.error === "string" ? parsedBody.error : JSON.stringify(parsedBody.error)
        );
      }
      const fieldMessages = [];
      for (const [field, value] of Object.entries(parsedBody)) {
        const msgs = Array.isArray(value) ? value : [String(value)];
        for (const msg of msgs) {
          if (!msg) continue;
          fieldMessages.push(field === "non_field_errors" ? msg : `${field.replace(/_/g, " ")}: ${msg}`);
        }
      }
      if (fieldMessages.length > 0) {
        throw new Error(fieldMessages.join(" "));
      }
      throw new Error(response.statusText || `Request failed (${response.status})`);
    }
    return parsedBody;
  }

  async function getJson(relativePath) {
    const response = await fetch(`${apiBaseUrl}${relativePath}`, {
      cache: "no-store",
    });
    return parseJsonResponseOrThrow(response);
  }

  async function sendJson(relativePath, httpMethod, requestBody) {
    const response = await fetch(`${apiBaseUrl}${relativePath}`, {
      method: httpMethod,
      cache: "no-store",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: requestBody !== undefined ? JSON.stringify(requestBody) : undefined,
    });
    return parseJsonResponseOrThrow(response);
  }

  return {
    getHome: () => getJson("/home-page-data/"),
    subscribeNewsletter: (payload) => sendJson("/subscribe/", "POST", payload),
    getAbout: () => getJson("/about-page-data/"),
    getClubroom: () => getJson("/clubroom-page-data/"),
    getContact: () => getJson("/contact-page-data/"),
    submitContactInquiry: (payload) => sendJson("/contact-inquiries/", "POST", payload),
    getEvents: () => getJson("/events-page-data/"),
    getFoodZone: () => getJson("/food-zone-page-data/"),
    getFunGames: () => getJson("/fun-games-page-data/"),
    getMallMap: () => getJson("/mall-map-data/"),
    getMovies: () => getJson("/movies-page-data/"),
    getOffices: () => getJson("/offices-page-data/"),
    getPrivacy: () => getJson("/privacy-policy/"),
    getServices: () => getJson("/services-page-data/"),
    getStore: () => getJson("/store-page-data/"),
    getSiteSettings: () => getJson("/site-settings/"),
    getPrMedia: () => getJson("/pr-media-page-data/"),
    getOffers: () => getJson("/offers-page-data/"),
  };
}
