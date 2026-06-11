/** Toggle one value in a multi-select filter set ("All" clears the set). */
export function toggleMultiFilter(value, allValue, setSelected) {
  if (value === allValue) {
    setSelected(new Set());
    return;
  }
  setSelected((prev) => {
    const next = new Set(prev);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    return next;
  });
}

/** True when the "All" option should look selected (nothing specific chosen). */
export function isAllFilterActive(selected) {
  return selected.size === 0;
}

/** True when a filter chip should look selected. */
export function isFilterActive(selected, value, allValue) {
  return value === allValue ? isAllFilterActive(selected) : selected.has(value);
}

/** OR match within one filter group — empty set means no restriction. */
export function matchesMultiFilter(selected, value) {
  return selected.size === 0 || selected.has(value);
}
