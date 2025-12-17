console.log("📦 productRoutes LOADED");

import express from "express";
import {
  getProducts,
  createProduct
} from "../controllers/productController.js";

const router = express.Router();

// Frontend uses this
router.get("/", getProducts);

// Scraper uses this
router.post("/", createProduct);

export default router;
