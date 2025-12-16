import Product from "../models/Product.js";

export const searchProducts = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ message: "Query is required" });
    }

    const normalizedQuery = query
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

console.log("SEARCHING FOR:", normalizedQuery);

    // Fetch & sort products
    const products = await Product.find({
  query: normalizedQuery,
  price: { $ne: null }
}).sort({ price: 1 });


    // Format response (IMPORTANT)
    const formattedResults = products.map(p => ({
      source: p.source,
      title: p.title,
      price: p.price,
      image: p.image,
      rating: p.rating,
      productUrl: p.productUrl
    }));

    res.json({
      query: normalizedQuery,
      bestDeal: formattedResults.length > 0 ? formattedResults[0] : null,
      results: formattedResults
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Search failed" });
  }
};
