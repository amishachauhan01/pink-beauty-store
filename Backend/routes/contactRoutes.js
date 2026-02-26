import express from "express";
import {
  createContact,
  getContacts,
  deleteContact,
  updateContact,
  patchContact
} from "../controllers/contactController.js";

import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public
router.post("/", createContact);

// Admin protected
router.get("/", verifyToken, getContacts);
router.delete("/:id", verifyToken, deleteContact);
router.put("/:id", verifyToken, updateContact);
router.patch("/:id", verifyToken, patchContact);

export default router;
