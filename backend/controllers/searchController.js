import Product from "../models/Product.js";

export const searchProducts = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ message: "Query is required" });
    }

    console.log("SEARCHING FOR:", query);

    // ✅ FIX: search by TITLE (works for ALL products)
    const products = await Product.find({
      title: { $regex: query, $options: "i" },
      price: { $ne: null }
    }).sort({ price: 1 });

    // Format response
    const formattedResults = products.map(p => ({
      source: p.source,
      title: p.title,
      price: p.price,
      image: p.image,
      rating: p.rating,
      productUrl: p.productUrl
    }));

    res.json({
      query,
      bestDeal: formattedResults.length > 0 ? formattedResults[0] : null,
      results: formattedResults
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Search failed" });
  }
};
