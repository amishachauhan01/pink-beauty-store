// controllers/adminController.js
import Admin from "../models/Admin.js";
import Contact from "../models/Contact.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ====== ADMIN LOGIN ======
export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  try {
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// ====== GET ALL CONTACTS ======
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch contacts" });
  }
};

// ====== DELETE CONTACT ======
export const deleteContact = async (req, res) => {
  const { id } = req.params;

  try {
    await Contact.findByIdAndDelete(id);
    res.json({ message: "Contact deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete contact" });
  }
};

// ====== OPTIONAL: UPDATE CONTACT STATUS ======
export const updateContact = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const contact = await Contact.findByIdAndUpdate(id, { status }, { new: true });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ error: "Failed to update contact" });
  }
};
