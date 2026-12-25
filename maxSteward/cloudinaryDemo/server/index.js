require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const cloudinary = require("cloudinary");
const multer = require("multer");
const path = require("path");

require("./connections/mongoConnection");

const PORT = process.env.PORT || 3000;
// Foundation

// ----- MIDDLEWARE #1: CORS -------

// opens op the server to all requests from all clients
app.use(cors());

// ----- MIDDLEWARE #2: MULTER -------
// handles file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // arg 1: error (saying 'null' here because there's no error
    // arg 2: destination/where the files shall be stored
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now();
    const extensionOfFile = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + extensionOfFile);
  },
});

// pass the storage config to multer
const upload = multer({ storage });

// DB Model
const Image = require("./models/Image"); // Import the Image model

// Route to handle image upload
app.post("/upload", upload.single("image"), (req, res) => {
  cloudinary.UploadStream.upload(req.file.path)
    .then((result) => {
      return new ImageModel({ imageUrl: result.secure_url });
    })
    .then((newImage) => {
      return newImage.save();
    });
    .then(savedImage => {
      console.log('savedImage is :', savedImageFromMongo)
      // send to browser client
      res.json(savedImageFromMongo)
    })

  // Log the file info
  console.log(req.file);

  res.send("File uploaded");
});

.catch(err => res.status(500).json({message: 'Cloudinary+MongoDB upload failed', err: err}))

// Listener
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
