// productController.js
import Product from "../models/Product.js";

/* ===== GET ALL PRODUCTS ===== */
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/* ===== GET PRODUCT BY ID ===== */
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/* ===== GET PRODUCTS BY CATEGORY ===== */
export const getProductsByCategory = async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.category });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/* ===== CREATE PRODUCT (ADMIN) ===== */
export const createProduct = async (req, res) => {
  try {
    // ✅ Agar multer se file aayi ho
    let imagePath = req.file ? "/assets/" + req.file.filename : req.body.image;

    const { name, category, price, salePrice, description } = req.body;

    // ✅ Sab fields check
    if (!name || !category || !price || !salePrice || !description || !imagePath) {
      return res.status(400).json({ message: "All fields including image are required" });
    }

    const product = await Product.create({
      name,
      category,
      price,
      salePrice,
      description,
      image: imagePath,
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("Create Product Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ===== UPDATE PRODUCT ===== */
export const updateProduct = async (req, res) => {
  try {
    // ✅ Agar file upload hui ho, use update karo, warna existing image ya req.body.image use karo
    const imagePath = req.file ? "/assets/" + req.file.filename : req.body.image;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { ...req.body, image: imagePath },
      { new: true }
    );

    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });

    res.json(updatedProduct);
  } catch (error) {
    console.error("Update Product Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ===== DELETE PRODUCT ===== */
export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product deleted" });
  } catch (err) {
    console.error("Delete Product Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
