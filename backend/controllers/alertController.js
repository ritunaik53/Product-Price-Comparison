import Alert from "../models/Alert.js";

// CREATE ALERT
export const createAlert = async (req, res) => {
  try {
    const { email, productId, targetPrice } = req.body;

    // ✅ BASIC VALIDATION (MUST BE INSIDE FUNCTION)
    if (!email || !productId || !targetPrice) {
      return res.status(400).json({
        message: "Missing fields",
      });
    }

    // ✅ PREVENT DUPLICATE ACTIVE ALERTS
    const existingAlert = await Alert.findOne({
      email,
      productId,
      active: true,
    });

    if (existingAlert) {
      return res.status(400).json({
        message: "Alert already exists for this product",
      });
    }

    const alert = await Alert.create({
      email,
      productId,
      targetPrice,
    });

    return res.status(201).json(alert);
  } catch (error) {
    console.error("Create alert error:", error);
    return res.status(500).json({
      message: "Failed to create alert",
    });
  }
};

// GET ALERTS BY EMAIL
export const getAlertsByEmail = async (req, res) => {
  try {
    const { email } = req.params;

    const alerts = await Alert.find({ email }).populate("productId");

    return res.json(alerts);
  } catch (error) {
    console.error("Get alerts error:", error);
    return res.status(500).json({
      message: "Failed to fetch alerts",
    });
  }
};
