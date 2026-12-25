// import libraries
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// load the .env file into process.env memory
dotenv.config();

// start the app object
const app = express();

// tell app how to read bodies
app.use(express.json());

// define PORT
const PORT = process.env.PORT || 3000;

// connect with MongoDB
const connectionString = process.env.MONGODB_URI;

mongoose
  .connect(connectionString, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(function () {
    console.log("Success: Connected to MongoDB");
  })
  .catch(function (grr) {
    console.log("Error connecting to MongoDB", grr);
  });

const BookModel = require("./models/bookModel");

// routes
app.get("/", function (req, res) {
  res.send("You have reached the Mongoose Demo Server");
});

// CREATE
app.post("/books", function (req, res) {
  // data comes in through req.body, destructure it
  let { title, author, category, year } = req.body;

  if (title && author && category && year) {
    // then I'll save to mongo
    // first create book object
    let bookObject = { title: title, author, category, year };

    // create book document in the database under Books collection
    BookModel.create(bookObject)
      // success
      .then(function (createdBook) {
        res
          .status(201)
          .json({ ok: true, message: "Book created", book: createdBook });
      })
      // failure
      .catch(function (grr) {
        res
          .status(400)
          .json({ ok: false, message: "Error: Book creation failed", grr });
      });
  } else {
    // throw a fit
    res
      .status(400)
      .json({ ok: false, message: "Error: creating book in database" });
  }
});

// READ
app.get("/books", function (req, res) {
  BookModel.find({})
    .then(function (books) {
      res.json(books);
    })
    .catch(function (err) {
      console.error("Error fetching books:", err); // Log the error
      res.status(500).json({ ok: false, message: "Error getting books", err });
    });
});

// DELETE
app.delete("/books/:id", function (req, res) {
  const idOfBookToBeDeleted = req.params.id;

  BookModel.findByIdAndDelete(idOfBookToBeDeleted)
    .then(function (deletedBook) {
      if (deletedBook) {
        res.json({
          ok: true,
          message: "Book successfully deleted",
          book: deletedBook,
        });
      } else {
        res.status(404).json({ ok: false, message: "Book not found" });
      }
    })
    .catch(function (err) {
      res.status(500).json({ ok: false, message: "Error deleting book", err });
    });
});

// UPDATE
app.put("/update/:id", function (req, res) {
  // Get the book that needs to be updated
  let updateBookId = req.params.id;
  // Parse out the new info from the body
  const { title, author, category, year } = req.body;
  // Sets the new values for the book
  BookModel.updateOne(
    { _id: updateBookId },
    { $set: { title, author, category, year } }
  )
    // If successful, confirm to the client that it was updated
    .then(function (data) {
      res.json({
        ok: true,
        message: `Success: ${updateBookId} successfully updated.`,
        data,
      });
    })
    // If fail, inform the client with a status code and message
    .catch(function (err) {
      res.status(404).json({
        ok: false,
        message: `Failure: ${updateBookId} not found.`,
        err,
      });
    });
});

// listen to the app
app.listen(PORT, function () {
  console.log(`API Server is running on port ${PORT}`);
});
