import express from "express";
import upload from "../middlewares/upload.js"; // ✅ multer middleware
import {
  getAllProducts,
  getProductById,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

// ================= PUBLIC ROUTES =================

// ✅ sab products
router.get("/", getAllProducts);

// ✅ category wise products
router.get("/category/:category", getProductsByCategory);

// ✅ single product by id
router.get("/:id", getProductById);

// ================= ADMIN ROUTES =================

// ✅ naya product add karna (image upload ke saath)
router.post("/", upload.single("image"), createProduct);

// ✅ product update (image bhi update ho sakta hai)
router.put("/:id", upload.single("image"), updateProduct);

// ✅ product delete
router.delete("/:id", deleteProduct);

export default router;
