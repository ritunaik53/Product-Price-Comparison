import express from "express";
import { searchProducts } from "../controllers/searchController.js";

const router = express.Router();

// GET /api/search?query=iphone
router.get("/", searchProducts);

export default router;
