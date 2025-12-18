import cron from "node-cron";
import { scrapeAmazon } from "../scrapers/amazon.js";  // adjust path if needed

const QUERY = "iphone 15";
const TARGET_PRICE = 70000; // set your alert threshold

console.log("Scheduler starting...");

cron.schedule("*/30 * * * *", async () => {  // runs every 30 minutes
  try {
    console.log("🔁 Cron running: checking Amazon prices...");

    const products = await scrapeAmazon(QUERY);

    products.forEach(p => {
      if (!p.price || p.price === "No price") return;

      // Convert price string to number safely
      const numericPrice = Number(p.price.replace(/[^\d]/g, ""));
      if (!numericPrice) return;

      if (numericPrice <= TARGET_PRICE) {
        console.log("🚨 PRICE ALERT 🚨");
        console.log("Product:", p.title);
        console.log("Price: ₹" + numericPrice);
        console.log("Link:", p.link);
        console.log("----------------------------");
      }
    });

  } catch (err) {
    console.error("❌ Cron error:", err.message);
  }
});

console.log("Scheduler initialized, waiting for first run...");
