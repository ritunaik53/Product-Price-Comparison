import express from "express";
import {
  createAlert,
  getAlertsByEmail,
} from "../controllers/alertController.js";

const router = express.Router();

// Create a price alert
router.post("/", createAlert);

// Get alerts by email (for dashboard later)
router.get("/:email", getAlertsByEmail);

export default router;
