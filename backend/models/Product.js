import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  query: { type: String, required: true },
  source: { type: String, required: true },

  title: String, // amazon | flipkart | croma | reliance
  price: Number, // clean number
  image: String,
  rating: Number,
  productUrl: String,

  lastChecked: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Product", productSchema);
