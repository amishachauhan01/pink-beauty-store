//routes/orderRoutes.js
import express from "express";
import {
  createOrder,
  getAllOrders,
  getUserOrders,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/orderController.js";

import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

/* =========================
   USER
========================= */
router.post("/", verifyToken, createOrder);
router.get("/my-orders", verifyToken, getUserOrders);

/* =========================
   ADMIN
========================= */
router.get("/", verifyToken, getAllOrders);
router.put("/:id/status", verifyToken, updateOrderStatus);
router.delete("/:id", verifyToken, deleteOrder);

export default router;
