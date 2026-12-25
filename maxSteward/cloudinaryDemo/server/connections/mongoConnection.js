require("dotenv").config();
const mongoose = require("mongoose");

const { MONGODB_URI } = process.env;

mongoose
  .connect(MONGODB_URI, { authSource: "admin" })
  .then(() => console.log(`Successfully Connected to DB: ${DB}`))
  .catch((error) => console.log(`Error connecting to Database`, error));
