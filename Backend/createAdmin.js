import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import Admin from "./models/Admin.js";

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("DB Connected");

    // Delete old admin
    await Admin.deleteMany({ email: "admin@gmail.com" });

    // Hash password properly in Node.js
    const hashedPassword = await bcrypt.hash("123456", 10);

    const admin = new Admin({
      email: "admin@gmail.com",
      password: hashedPassword,
    });

    await admin.save();
    console.log("✅ Admin created successfully with proper hash");
    process.exit();
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
