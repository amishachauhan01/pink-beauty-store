import multer from "multer";
import path from "path";

// ✅ Storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "assets"); // backend/assets folder
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname); // file extension
    const name = path.basename(file.originalname, ext).replace(/\s+/g, "-"); // spaces replace with '-'
    cb(null, name + "-" + Date.now() + ext); // unique filename
  }
});

// ✅ File filter (sirf images allow)
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"), false);
  }
};

// ✅ Upload middleware
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // max 5MB
});

export default upload;
