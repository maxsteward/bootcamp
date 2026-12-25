require('dotenv').config()
const express = require('express');
const app = express();
const cors = require('cors');

const PORT = process.env.PORT || 3000;
//Foundation

//Middleware
app.use(cors());

//Bring in mongo connection
require('./connections/mongoConnection');

//DB Model
const Image = require('./models/Image'); // Import the Image model

// Route to handle image upload
app.post('/upload', async (req, res) => {
      //Upload our image to cloudinary
      //Upon successful response from cloudinary save url to DB
      // Error happens respond accordingly
});

//Listener
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});



