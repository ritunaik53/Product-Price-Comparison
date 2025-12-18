import axios from "axios";

import { scrapeAmazon } from "./scrapers/amazon.js";
import scrapeFlipkart from "./scrapers/flipkart.js";
import scrapeCroma from "./scrapers/croma.js";
import scrapeReliance from "./scrapers/reliancedigital.js";

const BACKEND_URL = "http://localhost:5000/api/products";

async function sendToBackend({ query, source, products }) {
  console.log(
    `Sending ${source} data to backend (${products.length} items)...`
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

  console.log(
    `✅ Backend accepted ${source} data (status ${res.status})`
  );
}

async function run() {
  try {
    const query = "iphone 15";
    console.log("🚀 Starting scraper run for:", query);

    // AMAZON
    const amazon = await scrapeAmazon(query);
    await sendToBackend({
      query,
      source: "amazon",
      products: amazon,
    });

    // FLIPKART
    const flipkart = await scrapeFlipkart(query);
    await sendToBackend({
      query,
      source: "flipkart",
      products: flipkart,
    });

    // CROMA
    const croma = await scrapeCroma(query);
    await sendToBackend({
      query,
      source: "croma",
      products: croma,
    });

    // RELIANCE
    const reliance = await scrapeReliance(query);
    await sendToBackend({
      query,
      source: "reliance",
      products: reliance,
    });

    console.log("🎉 ALL SCRAPERS COMPLETED SUCCESSFULLY");
  } catch (err) {
    console.error("❌ SCRAPER FAILED");

    if (err.response) {
      console.error("STATUS:", err.response.status);
      console.error("DATA:", err.response.data);
    } else {
      console.error("ERROR:", err.message);
    }

    process.exit(1); // stop immediately on failure
  }
}

run();