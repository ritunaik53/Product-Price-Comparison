export function normalizeFlipkart(raw, query) {
  // 1️⃣ Reject garbage
  if (
    !raw.title ||
    raw.title === "No title" ||
    !raw.link ||
    raw.link === "No link"
  ) {
    return null;
  }

  // 2️⃣ Parse price
  let priceNumber = null;
  if (raw.price && raw.price !== "No price") {
    const digitsOnly = raw.price.replace(/[^0-9]/g, "");
    if (digitsOnly.length > 0) {
      priceNumber = Number(digitsOnly);
    }
  }

  // 3️⃣ Ignore unrealistic prices
  if (priceNumber !== null && priceNumber < 1000) {
    priceNumber = null;
  }

  return {
    query: query.toLowerCase().replace(/[^a-z0-9]/g, ""),
    source: "flipkart",
    title: raw.title,
    price: priceNumber,
    image: raw.img || null,
    rating: null, // Flipkart rating not scraped
    productUrl: raw.link,
    lastChecked: new Date()
  };
}
