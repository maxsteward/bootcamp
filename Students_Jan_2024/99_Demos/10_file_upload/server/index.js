require('dotenv').config()
const express = require('express');
const app = express();
const cors = require('cors');
const multer = require('multer');
const path = require('path');

// cloudinary is a cloud service that provides 1. image file upload, 
// 2. file store and 3. file serve function
// const cloudinary = require('cloudinary').v2;
const cloudinary = require('./connections/cloudinary')
// Mongo Connection has been made
// happens when server starts
require('./connections/mongoConnection')

// DB Image Model
const ImageModel = require('./models/Image')

const PORT = process.env.PORT || 3000;

// MIDDLEWARE
// Handles CORS - opens up the server to all requests from all clients
app.use(cors());

// MIDDLEWARE
// multer a.k.a upload
const storage = multer.diskStorage({
  destination: function(req, file, cb){
    // 1. arg1 == error, here null
    // 2. arg2 == destination where the files shall be stored
    cb(null, 'uploads/')
  },
  filename: function(req, file, cb){
    // generate a unique name for the file (could have used original name)
    const uniqueSuffix = Date.now();
    const extensionOfFile = path.extname(file.originalname);
    // cb(null, file.originalname)
    cb(null, file.fieldname + '-' + uniqueSuffix + extensionOfFile)
  }
})

// pass the storage config to multer
const upload = multer({storage})

//Bring in mongo connection
require('./connections/mongoConnection');

//DB Model
const Image = require('./models/Image'); // Import the Image model

// Route to handle image upload
app.post('/upload', upload.single('image'), (req, res) => {
  // Upload our image to cloudinary
  cloudinary.uploader.upload(req.file.path)
  .then(result => {
    return new ImageModel({imageUrl: result.secure_url})
  })
  .then(newImage => {
    // save the model to mongo
    return newImage.save()
  })
  .then(savedImageFromMongo => {
    console.log('savedImage is :', savedImageFromMongo)
    // send to browser client
    res.json(savedImageFromMongo)
  })
  .catch(err => res.status(500).json(
    {
      message: "Cloudinary + MongoDB upload failed", 
      err: err
    }
  ))
});

//Listener
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});



