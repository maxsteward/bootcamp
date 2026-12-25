const mongoose = require("mongoose");

// define a bookSchema, it's a blueprint
const bookSchema = new mongoose.Schema({
  title: {
    type: String, // has to be String
    required: true, // is required
    maxlength: 100, // maximum length is 100
  },
  author: {
    type: String,
    required: true,
    maxlength: 50,
  },
  category: String,
  year: {
    type: Number,
    min: 1000,
    max: new Date().getFullYear(),
  },
});

// define a BookModel which is an object that our
// code can work with
const BookModel = mongoose.model("Books", bookSchema);

// export it so the app can use it.
module.exports = BookModel;
