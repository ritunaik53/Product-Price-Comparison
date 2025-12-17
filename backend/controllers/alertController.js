import Alert from "../models/Alert.js";

// CREATE ALERT
export const createAlert = async (req, res) => {
  try {
    const { email, productId, targetPrice } = req.body;

    // Basic validation
    if (!email || !productId || !targetPrice) {
      return res.status(400).json({
        message: "email, productId and targetPrice are required",
      });
    }

    const alert = await Alert.create({
      email,
      productId,
      targetPrice,
    });

    return res.status(201).json({
      message: "Alert created successfully",
      alert,
    });
  } catch (error) {
    console.error("❌ Create alert error:", error);
    return res.status(500).json({
      message: "Failed to create alert",
      error: error.message,
    });
  }
};

// GET ALERTS BY EMAIL (for dashboard later)
export const getAlertsByEmail = async (req, res) => {
  try {
    const { email } = req.params;

    const alerts = await Alert.find({ email }).populate("productId");

    return res.json(alerts);
  } catch (error) {
    console.error("❌ Fetch alerts error:", error);
    return res.status(500).json({
      message: "Failed to fetch alerts",
      error: error.message,
    });
  }
};
