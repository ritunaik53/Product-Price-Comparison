export function normalizeReliance(raw, query) {
  // 1Reject garbage
  if (
    !raw.title ||
    raw.title === "No title" ||
    !raw.link ||
    raw.link === "No link"
  ) {
    return null;
  }

  // Parse price
  let priceNumber = null;
  if (raw.price && raw.price !== "No price") {
    const digitsOnly = raw.price.replace(/[^0-9]/g, "");
    if (digitsOnly.length > 0) {
      priceNumber = Number(digitsOnly);
    }
  }

  // Ignore unrealistic prices
  if (priceNumber !== null && priceNumber < 1000) {
    priceNumber = null;
  }

  return {
    query: query.toLowerCase().replace(/[^a-z0-9]/g, ""),
    source: "reliance",
    title: raw.title,
    price: priceNumber,
    image: raw.img || null,
    rating: null,
    productUrl: raw.link,
    lastChecked: new Date()
  };
}
