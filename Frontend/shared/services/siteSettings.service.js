import { createPublicApiClient } from "@/core/api/publicClient";

/** Map Django site-settings payload to frontend contact shape. */
export function normalizeSiteSettings(data) {
  if (!data || typeof data !== "object") return null;
  return {
    name: data.name || "Avinash Magneto The Mall",
    tagline: data.tagline || "",
    address: data.address || "",
    phone: data.phone || "",
    phoneTel: data.phone_tel || "",
    phoneDisplay: data.phone_display || data.phone || "",
    whatsappTel: data.whatsapp_tel || "",
    whatsappUrl: data.whatsapp_url || "",
    email: data.email || "",
    googleMapsUrl: data.google_maps_url || "",
    googleMapsEmbed: data.google_maps_embed || "",
    social: {
      instagram: data.social?.instagram || "",
      facebook: data.social?.facebook || "",
      youtube: data.social?.youtube || "",
    },
    copyrightName: data.copyright_name || "Avinash Magneto The Mall",
  };
}

export async function loadSiteSettings() {
  const client = createPublicApiClient();
  const data = await client.getSiteSettings();
  return normalizeSiteSettings(data);
}
