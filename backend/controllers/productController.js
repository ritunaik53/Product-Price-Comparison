import Product from "../models/Product.js";
import PriceHistory from "../models/PriceHistory.js";

import { normalizeAmazon } from "../utils/normalizeAmazon.js";
import { normalizeFlipkart } from "../utils/normalizeFlipkart.js";
import { normalizeCroma } from "../utils/normalizeCroma.js";
import { normalizeReliance } from "../utils/normalizeReliance.js";

//GET ALL PRODUCTS
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    return res.json(products);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch products",
      error: error.message
    });
  }
};

//POST PRODUCTS FROM SCRAPER
export const createProduct = async (req, res) => {
  try {
    const { query, source, products } = req.body;

    console.log("➡️ createProduct called for source:", source);

    // Basic validation
    if (!query || !source || !Array.isArray(products)) {
      return res.status(400).json({
        message: "Expected query, source, and products[]"
      });
    }

    console.log("RAW PRODUCT SAMPLE:", products[0]);

    // Pick correct normalizer
    let normalizer;
    if (source === "amazon") normalizer = normalizeAmazon;
    else if (source === "flipkart") normalizer = normalizeFlipkart;
    else if (source === "croma") normalizer = normalizeCroma;
    else if (source === "reliance") normalizer = normalizeReliance;
    else {
      return res.status(400).json({ message: "Unknown source" });
    }

    // Normalize & filter bad data
    const normalizedProducts = products
      .map(p => normalizer(p, query))
      .filter(Boolean);

    console.log(
  "BACKEND: inserting",
  normalizedProducts.length,
  "products for",
  source
);

    if (normalizedProducts.length === 0) {
      return res.status(200).json({
        message: "No valid products to insert"
      });
    }

    // Insert once
    const savedProducts = await Product.insertMany(normalizedProducts);
    // Save price history for each inserted product
  for (const product of savedProducts) {
    if (product.price != null) {
      await PriceHistory.create({
       productId: product._id,
       price: product.price,
     });
    }
  }

    return res.status(201).json(savedProducts);

  } catch (error) {
    console.error("🔥 FULL ERROR 🔥", error);
    return res.status(500).json({
      message: "Failed to create products",
      error: error.message
    });
  }
};
