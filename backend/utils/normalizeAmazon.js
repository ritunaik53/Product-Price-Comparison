export function normalizeAmazon(raw, query) {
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
    // Indian Amazon already gives rupees, NOT paise
    const digitsOnly = raw.price.replace(/[^0-9]/g, "");

    if (digitsOnly.length > 0) {
      priceNumber = Number(digitsOnly);
    }
  }

  // sanity check
  if (priceNumber !== null && priceNumber < 1000) {
    return null;
  }

  let ratingNumber = null;
  if (raw.rating && raw.rating !== "No rating") {
    ratingNumber = parseFloat(raw.rating);
  }

  return {
    query: query.toLowerCase().replace(/[^a-z0-9]/g, ""),
    source: "amazon",
    title: raw.title,
    price: priceNumber,
    image: raw.img || null,
    rating: ratingNumber,
    productUrl: raw.link,
    lastChecked: new Date()
  };
}

