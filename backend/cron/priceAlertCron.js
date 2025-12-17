import cron from "node-cron";
import Alert from "../models/Alert.js";
import Product from "../models/Product.js";
import { sendPriceAlert } from "../utils/mailer.js";

cron.schedule("*/5 * * * *", async () => {
  console.log("⏰ Checking price alerts...");

  const alerts = await Alert.find({ active: true });

  for (const alert of alerts) {
    const product = await Product.findById(alert.productId);
    if (!product || product.price == null) continue;

    if (product.price <= alert.targetPrice) {
      await sendPriceAlert(alert.email, product);

      alert.active = false;
      await alert.save();

      console.log(`✅ Alert sent to ${alert.email}`);
    }
  }
});
