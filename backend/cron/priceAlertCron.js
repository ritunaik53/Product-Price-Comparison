import cron from "node-cron";
import Alert from "../models/Alert.js";
import Product from "../models/Product.js";
import PriceHistory from "../models/PriceHistory.js";
import { sendPriceAlert } from "../utils/mailer.js";

cron.schedule("*/1 * * * *", async () => {
  console.log("⏰ Checking price alerts...");

  try {
    const alerts = await Alert.find({ active: true });

    for (const alert of alerts) {
      try {
        const product = await Product.findById(alert.productId);
        if (!product || product.price == null) continue;

        // 🔒 ADD-ONLY: price history logging (cannot break alerts)
        try {
          await PriceHistory.create({
            productId: product._id,
            price: product.price,
          });
        } catch (historyErr) {
          console.error(
            `⚠️ Price history save failed for product ${product._id}`,
            historyErr
          );
        }

        // 🔔 EXISTING WORKING LOGIC (UNCHANGED)
        if (product.price <= alert.targetPrice) {
          await sendPriceAlert(alert.email, product);
          alert.active = false;
          await alert.save();

          console.log(`✅ Alert sent to ${alert.email}`);
        }
      } catch (err) {
        console.error(
          `❌ Alert check failed for alert ${alert._id}`,
          err
        );
      }
    }
  } catch (err) {
    console.error("❌ Cron execution failed:", err);
  }
});
