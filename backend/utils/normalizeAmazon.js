export function normalizeAmazon(raw, query) {
  if (
    !raw.title ||
    raw.title === "No title" ||
    !raw.link ||
    raw.link === "No link" ||
    !raw.price ||
    raw.price === "No price"
  ) {
    return null;
  }

  // raw.price = ₹1,34,900
  const digitsOnly = raw.price.replace(/[^0-9]/g, "");
  const priceNumber = Number(digitsOnly);

  if (!priceNumber || priceNumber < 100) {
    return null;
  }

  const normalizedQuery = query
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  return {
    query: normalizedQuery,
    source: "amazon",
    title: raw.title.trim(),
    price: priceNumber,
    image: raw.img || null,
    productUrl: raw.link,
    lastChecked: new Date(),
  };
}
