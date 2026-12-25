// file receiving module, aka multer
const multer = require("multer");

// file mgmt module, aka path
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  let ext = path.extname(file.originalname);
  if (ext !== ".jpg" && ext !== ".png" && ext !== ".jpeg") {
    cb(new Error("Unsupported file type"), false);
  } else {
    cb(null, true);
  }
};

module.exports = multer({
  storage: storage,
  fileFilter: fileFilter,
});
