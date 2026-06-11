/** Hero spotlight images for home events (above the card grid) */
export const HOME_EVENT_SPOTLIGHT_IMAGES = [
  "/images/events/spotlight-atrium.jpg",
  "/images/events/spotlight-brand.jpg",
  "/images/events/spotlight-cultural.jpg",
  "/images/events/spotlight-seasonal.jpg",
];

export function spotlightImageForEvent(event, index) {
  return HOME_EVENT_SPOTLIGHT_IMAGES[index] || null;
}
