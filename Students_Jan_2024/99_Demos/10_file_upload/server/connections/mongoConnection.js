require('dotenv').config()
const mongoose = require('mongoose');

const { MONGODB_URI } = process.env;

mongoose.connect(MONGODB_URI, {authSource: "admin"})
    .then(() => console.log(`Successfully Connected to MongoDB`))
    .catch((error) => console.log(`Error connecting to Mongo Database`, error))