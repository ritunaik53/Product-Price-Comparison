import { normalizeAmazon } from "./normalizeAmazon.js";
import { normalizeFlipkart } from "./normalizeFlipkart.js";
import { normalizeCroma } from "./normalizeCroma.js";
import { normalizeReliance } from "./normalizeReliance.js";

export function normalizeProduct(source, rawProduct, query) {
  switch (source) {
    case "amazon":
      return normalizeAmazon(rawProduct, query);
    case "flipkart":
      return normalizeFlipkart(rawProduct, query);
    case "croma":
      return normalizeCroma(rawProduct, query);
    case "reliance":
      return normalizeReliance(rawProduct, query);
    default:
      throw new Error("Unknown source");
  }
}
