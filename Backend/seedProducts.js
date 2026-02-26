import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js"; // Product model
import productsData from "./data/products.js"; // products.js

dotenv.config();

const seedProducts = async () => {
  try {
    // 1️⃣ MongoDB connect
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // 2️⃣ Purane products delete
    await Product.deleteMany();

    // 3️⃣ Insert products
    // ✅ Backend ke liye images ka path set karte hain
    const products = productsData.map((item) => ({
      ...item,
      // frontend ke assets path ko backend static path me convert
      image: `/assets/${item.image.split("/").pop()}`,
    }));

    await Product.insertMany(products);
    console.log("All products seeded successfully ✅");

    process.exit();
  } catch (error) {
    console.error("Seeding Error:", error);
    process.exit(1);
  }
};

seedProducts();
