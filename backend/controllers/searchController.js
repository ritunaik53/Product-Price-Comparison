import Product from "../models/Product.js";

import { scrapeAmazon } from "../../Role3- Scraping/scrapers/amazon.js";
import scrapeFlipkart from "../../Role3- Scraping/scrapers/flipkart.js";
import scrapeCroma from "../../Role3- Scraping/scrapers/croma.js";

import { normalizeAmazon } from "../utils/normalizeAmazon.js";
import { normalizeFlipkart } from "../utils/normalizeFlipkart.js";
import { normalizeCroma } from "../utils/normalizeCroma.js";

export const searchProducts = async (req, res) => {
  const rawQuery = req.query.query;

  if (!rawQuery) {
    return res.status(400).json({ message: "Query is required" });
  }

  const query = rawQuery.toLowerCase().replace(/[^a-z0-9]/g, "");
  console.log(`[SEARCH] Live scraping for: ${query}`);

  try {
    const results = [];
    
    const upsertProduct = async (product) => {
      return await Product.findOneAndUpdate(
        {
          source: product.source,
          productUrl: product.productUrl,
        },
        {
          $set: {
            ...product,
            lastChecked: new Date(),
          },
        },
        {
          upsert: true,
          new: true, 
        }
      );
    };

    // amazon
    try {
      const amazon = await scrapeAmazon(query);
      const normalized = amazon
        .map((p) => normalizeAmazon(p, query))
        .filter(Boolean);

      for (const p of normalized) {
        const saved = await upsertProduct(p);
        results.push(saved);
      }

      console.log("[SCRAPER] Amazon success");
    } catch {
      console.log("[SCRAPER] Amazon failed");
    }

    // flipkart
    try {
      const flipkart = await scrapeFlipkart(query);
      const normalized = flipkart
        .map((p) => normalizeFlipkart(p, query))
        .filter(Boolean);

      for (const p of normalized) {
        const saved = await upsertProduct(p);
        results.push(saved);
      }

      console.log("[SCRAPER] Flipkart success");
    } catch {
      console.log("[SCRAPER] Flipkart failed");
    }

    // croma
    try {
      const croma = await scrapeCroma(query);
      const normalized = croma
        .map((p) => normalizeCroma(p, query))
        .filter(Boolean)
        .filter(
          (p) =>
            p.price != null &&
            p.title.length > 10 &&
            p.productUrl &&
            !p.productUrl.endsWith("/croma.com") &&
            !p.productUrl.endsWith("croma.com/") &&
            p.productUrl !== "https://www.croma.com"
        );

      for (const p of normalized) {
        const saved = await upsertProduct(p);
        results.push(saved);
      }

      console.log("[SCRAPER] Croma success");
    } catch {
      console.log("[SCRAPER] Croma failed");
    }

    // sort cheapest first
    results.sort((a, b) => a.price - b.price);

    return res.json({
      source: "live",
      query,
      results, // includes id
    });

  } catch (error) {
    console.error("Search failed:", error.message);
    return res.status(500).json({ message: "Search failed" });
  }
};
