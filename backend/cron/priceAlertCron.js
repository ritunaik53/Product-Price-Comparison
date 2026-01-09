import cron from "node-cron";
import mongoose from "mongoose";
import Alert from "../models/Alert.js";
import Product from "../models/Product.js";
import PriceHistory from "../models/PriceHistory.js";
import { sendPriceAlert } from "../utils/mailer.js";

/**
 * Run every 5 minutes (NOT every minute)
 * This avoids MongoDB Atlas free-tier DNS + CPU issues
 */
cron.schedule("*/5 * * * *", async () => {
  console.log("⏰ Checking price alerts...");

  // ✅ SAFETY CHECK — skip if Mongo is disconnected
  if (mongoose.connection.readyState !== 1) {
    console.warn("⚠️ MongoDB not connected. Skipping alert check.");
    return;
  }

  try {
    const alerts = await Alert.find({ active: true });

    if (alerts.length === 0) {
      console.log("ℹ️ No active alerts found");
      return;
    }

    for (const alert of alerts) {
      try {
        const product = await Product.findById(alert.productId);

        if (!product) {
          console.warn(`⚠️ Product not found for alert ${alert._id}`);
          continue;
        }

        if (product.price == null) {
          console.warn(`⚠️ Product price missing for ${product._id}`);
          continue;
        }

        console.log(
          `🔍 Alert check → ${alert.email} | price: ₹${product.price} | target: ₹${alert.targetPrice}`
        );

        // 🔒 SAFE: price history logging (non-blocking)
        try {
          await PriceHistory.create({
            productId: product._id,
            price: product.price,
          });
        } catch (historyErr) {
          console.error(
            `⚠️ Price history save failed for product ${product._id}`
          );
        }

        // 🔔 ALERT CONDITION
        if (product.price <= alert.targetPrice) {
          await sendPriceAlert(alert.email, product);

          alert.active = false;
          await alert.save();

          console.log(`✅ Alert email sent to ${alert.email}`);
        }
      } catch (alertErr) {
        console.error(
          `❌ Error processing alert ${alert._id}`,
          alertErr.message
        );
      }
    }
  } catch (err) {
    console.error("❌ Cron execution failed:", err.message);
  }
});
