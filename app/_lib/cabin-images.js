// Local, licensed stock photography for each cabin (Pexels License —
// sources listed in README.md). The cabins themselves come from Supabase;
// this UI-level mapping only decides which photo represents each cabin,
// so the production database is never modified for imagery.
const CABIN_IMAGES = {
  "001": {
    src: "/images/cabins/cabin-001.webp",
    alt: "Wooden cabin with a balcony beneath rocky Dolomite peaks",
  },
  "002": {
    src: "/images/cabins/cabin-002.webp",
    alt: "Rustic wooden cabin on a green meadow below forested mountains",
  },
  "003": {
    src: "/images/cabins/cabin-003.webp",
    alt: "Timber and stone cabin against rugged alpine peaks",
  },
  "004": {
    src: "/images/cabins/cabin-004.webp",
    alt: "Small cabin in a flowering meadow under sunlit Dolomite towers",
  },
  "005": {
    src: "/images/cabins/cabin-005.webp",
    alt: "A-frame style cabin in a high rocky mountain valley",
  },
  "006": {
    src: "/images/cabins/cabin-006.webp",
    alt: "Wooden cabins among pine trees below a dramatic peak",
  },
  "007": {
    src: "/images/cabins/cabin-007.webp",
    alt: "Two wooden cabins on a wide alpine meadow with snow-capped peaks beyond",
  },
  "008": {
    src: "/images/cabins/cabin-008.webp",
    alt: "Cluster of wooden cabins on a mountain road beneath Dolomite rock faces",
  },
};

const FALLBACKS = Object.values(CABIN_IMAGES);

export function getCabinImage(cabin) {
  if (!cabin) return FALLBACKS[0];

  const byName = CABIN_IMAGES[String(cabin.name ?? "").trim()];
  if (byName) return byName;

  const numericId = Number(cabin.id ?? cabin.cabinId);
  if (Number.isFinite(numericId) && numericId > 0) {
    return FALLBACKS[(numericId - 1) % FALLBACKS.length];
  }

  return FALLBACKS[0];
}
