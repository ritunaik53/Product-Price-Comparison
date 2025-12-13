import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import productRoutes from "./routes/productRoutes.js";

console.log("INDEX.JS STARTING");
console.log("MONGO_URI:", process.env.MONGO_URI);

// connect DB
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Backend server running!");
});

// PRODUCTS ROUTE (🔥 MUST BE BEFORE listen)
app.use("/api/products", productRoutes);

// test insert ONCE
const testInsert = async () => {
  const exists = await Product.findOne({ title: "Sample Laptop" });
  if (exists) return;

  await Product.create({
    title: "Sample Laptop",
    price: 50000,
    site: "Amazon"
  });
};

testInsert();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
