/** Map store records to mall-map category filter ids */
export function storeFilterZone(store) {
  const cat = (store.category || "").toLowerCase();
  const name = (store.name || "").toLowerCase();
  const zone = (store.zone || "").toLowerCase();

  if (
    zone === "food" ||
    cat.includes("food") ||
    cat.includes("dining") ||
    cat.includes("cafe") ||
    cat.includes("restaurant") ||
    cat.includes("nightlife") ||
    cat.includes("pub")
  ) {
    return "food";
  }

  if (
    zone === "gaming" ||
    name.includes("pvr") ||
    name.includes("timezone") ||
    name.includes("jumpy") ||
    name.includes("doodle") ||
    cat.includes("entertainment") ||
    cat.includes("cinema") ||
    cat.includes("games")
  ) {
    return "gaming";
  }

  if (
    cat.includes("beauty") ||
    cat.includes("spa") ||
    cat.includes("wellness") ||
    cat.includes("optical") ||
    cat.includes("fragrance")
  ) {
    return "beauty";
  }

  if (
    cat.includes("business") ||
    cat.includes("office") ||
    name.includes("offizo") ||
    name.includes("conclave") ||
    cat.includes("bank") ||
    cat.includes("service")
  ) {
    return "services";
  }

  return "retail";
}

export function storeMatchesMapFilters(store, activeCategory, query = "") {
  const q = query.trim().toLowerCase();
  const matchesCategory = !activeCategory || storeFilterZone(store) === activeCategory;
  const matchesQuery =
    !q ||
    store.name.toLowerCase().includes(q) ||
    store.category.toLowerCase().includes(q);
  return matchesCategory && matchesQuery;
}
