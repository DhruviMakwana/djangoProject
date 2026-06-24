/** Case-insensitive A–Z sort for store brands, restaurants, etc. */
export function sortByName(items, nameKey = "name") {
  return [...items].sort((a, b) =>
    String(a[nameKey] || "").localeCompare(String(b[nameKey] || ""), undefined, {
      sensitivity: "base",
      numeric: true,
    })
  );
}
