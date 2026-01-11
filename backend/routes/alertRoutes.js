import express from "express";
import {
  createAlert,
  getAlertsByEmail,
} from "../controllers/alertController.js";

const router = express.Router();

// create a price alert
router.post("/", createAlert);

// get alerts by email 
router.get("/:email", getAlertsByEmail);

export default router;
