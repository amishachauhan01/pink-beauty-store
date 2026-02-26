// Backend/routes/authRoutes.js
import express from "express";
import { signup, login, getUsers, deleteUser } from "../controllers/authController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ✅ AUTH
router.post("/signup", signup);
router.post("/login", login);

// ✅ USER MANAGEMENT (Admin Dashboard)
router.get("/users", verifyToken, getUsers);
router.delete("/users/:id", verifyToken, deleteUser);

export default router;
