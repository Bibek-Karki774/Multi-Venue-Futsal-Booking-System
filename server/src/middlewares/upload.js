const multer = require("multer");
const path = require("path");


const storage = multer.diskStorage({
  destination: "uploads/proof/",
  filename: (req, file, cb) => {
    const dateTime = new Date().toISOString().replaceAll(":", "-").replaceAll(".", "-")
    cb(null, dateTime + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf" || file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF or image allowed."));
    }
  },
});

module.exports = upload;