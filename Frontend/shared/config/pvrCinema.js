/** PVR Avinash Magneto Mall — BookMyShow cinema page (Raipur) */
/** Cinema code PMRM — base /cinemas/.../ path alone returns 404 on BookMyShow */
export const PVR_BOOKMYSHOW_URL =
  "https://in.bookmyshow.com/cinemas/raipur/pvr-magneto-mall-raipur/buytickets/PMRM";

export const PVR_BOOK_LABEL = "Book on BookMyShow";

/** BookMyShow only serves this cinema with the PMRM buytickets path */
export function resolveBookMyShowUrl(url) {
  if (!url || typeof url !== "string") return PVR_BOOKMYSHOW_URL;
  const trimmed = url.trim();
  if (!trimmed.includes("bookmyshow.com")) return PVR_BOOKMYSHOW_URL;
  if (trimmed.includes("/buytickets/PMRM")) return trimmed;
  return PVR_BOOKMYSHOW_URL;
}
