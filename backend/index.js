import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import alertRoutes from "./routes/alertRoutes.js";
import "./cron/priceAlertCron.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();

app.use(helmet());
//middleware
app.use(cors());
app.use(express.json());

// rate limit only API routes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
});


app.use("/api", apiLimiter);


app.post("/__test", (req, res) => {
  console.log("🧪 TEST ROUTE HIT");
  res.json({ ok: true });
});

// connect DB (NO return, NO exit)
connectDB();

app.use((req, res, next) => {
  console.log("➡️ Incoming request:", req.method, req.url);
  next();
});
// routes (MUST be top-level)
app.use("/api/products", productRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/alerts", alertRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Backend server running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

