/**
 * Magneto Mall API client.
 * @param {{
 *   baseUrl: string,
 * }} opts
 */
export function createMagnetoApiClient(opts) {
  const { baseUrl } = opts;
  const apiBaseUrl = baseUrl.replace(/\/$/, "");
  const isServer = typeof window === "undefined";

  function buildFetchInit({ method, body } = {}) {
    const init = {
      headers: {
        Accept: "application/json",
      },
    };

    // Next.js + cache-bust headers — server only (break browser CORS + client fetch)
    if (isServer) {
      init.cache = "no-store";
      init.next = { revalidate: 0 };
      init.headers["Cache-Control"] = "no-cache, no-store, must-revalidate";
      init.headers["Pragma"] = "no-cache";
    }

    if (method) init.method = method;
    if (body !== undefined) {
      init.headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(body);
    }

    return init;
  }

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
    const url = `${apiBaseUrl}${relativePath}`;
    let response;
    try {
      response = await fetch(url, buildFetchInit());
    } catch (error) {
      const hint = " Start Django: python manage.py runserver 127.0.0.1:8000";
      throw new Error(`API request failed for ${url}.${hint} (${error?.message || error})`);
    }
    return parseJsonResponseOrThrow(response);
  }

  async function sendJson(relativePath, httpMethod, requestBody) {
    const response = await fetch(
      `${apiBaseUrl}${relativePath}`,
      buildFetchInit({ method: httpMethod, body: requestBody })
    );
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
    getPageSeo: (pageKey) => getJson(`/page-seo-data/${encodeURIComponent(pageKey)}/`),
  };
}
