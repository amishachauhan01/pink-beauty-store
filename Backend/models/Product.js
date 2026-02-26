import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { 
      type: String, 
      required: true, 
      enum: ["dresses", "tops", "beauty", "clothing", "look"] 
    },
    image: { type: String, required: true },
    price: Number,
    salePrice: Number,
    description: String
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
