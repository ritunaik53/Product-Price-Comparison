import axios from "axios";

// Scrapers
import { scrapeAmazon } from "./scrapers/amazon.js";
import scrapeFlipkart from "./scrapers/flipkart.js";
import scrapeCroma from "./scrapers/croma.js";
import scrapeReliance from "./scrapers/reliancedigital.js";

// Configuration
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000/api/products";

// Helper function to send data to backend
async function sendToBackend({ query, source, products }) {
  try {
    console.log(
      `Sending ${source} data to backend (${products.length} items)`
    );

    const res = await axios.post(
      BACKEND_URL,
      {
        query,
        source,
        products,
      },
      {
        timeout: 15000,
      }
    );

    console.log(`Backend accepted ${source} data (status ${res.status})`);
  } catch (err) {
    console.error(`Failed to send ${source} data to backend`);
    console.error(err.message);
  }
}

// Main scraper runner
async function run() {
  const query = "iphone 15";
  console.log("Starting scraper run for:", query);

  // Amazon
  try {
    const amazon = await scrapeAmazon(query);
    await sendToBackend({
      query,
      source: "amazon",
      products: amazon,
    });
  } catch (err) {
    console.error("Amazon scraper failed:", err.message);
  }

  // Flipkart
  try {
    const flipkart = await scrapeFlipkart(query);
    await sendToBackend({
      query,
      source: "flipkart",
      products: flipkart,
    });
  } catch (err) {
    console.error("Flipkart scraper failed:", err.message);
  }

  // Croma
  try {
    const croma = await scrapeCroma(query);
    await sendToBackend({
      query,
      source: "croma",
      products: croma,
    });
  } catch (err) {
    console.error("Croma scraper failed:", err.message);
  }

  // Reliance Digital
  try {
    const reliance = await scrapeReliance(query);
    await sendToBackend({
      query,
      source: "reliance",
      products: reliance,
    });
  } catch (err) {
    console.error("Reliance scraper failed:", err.message);
  }

  console.log("Scraper run completed with partial success allowed");
}

// Safe execution control
if (process.env.RUN_SCRAPER === "true") {
  run();
} else {
  console.log("Scraper disabled because RUN_SCRAPER is not true");
}
