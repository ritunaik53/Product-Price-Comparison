export function normalizeFlipkart(raw, query) {
  // reject junk cards
  if (
    !raw.title ||
    raw.title === "No title" ||
    !raw.link ||
    raw.link === "No link"
  ) {
    return null;
  }

  let priceNumber = null;

  if (raw.price && raw.price !== "No price") {
    const digitsOnly = raw.price.replace(/[^0-9]/g, "");

    if (digitsOnly.length > 0) {
      priceNumber = Number(digitsOnly);
    }
  }

  // sanity check (LESS aggressive)
  if (priceNumber !== null && priceNumber < 100) {
    return null;
  }

  let ratingNumber = null;
  if (raw.rating && raw.rating !== "No rating") {
    ratingNumber = parseFloat(raw.rating);
  }

  const normalizedQuery = query
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  return {
    query: normalizedQuery,
    source: "flipkart",
    title: raw.title.trim(),
    price: priceNumber,
    image: raw.img || null,
    rating: ratingNumber,
    productUrl: raw.link,
    lastChecked: new Date(),
  };
}
