// import libraries
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

// load the .env file into process.env memory
dotenv.config();

// create the express app object
const app = express();

// create PORT
const PORT = process.env.PORT || 3000;

// mongoose connection
const MONGODB_URI = process.env.MONGODB_URI;
mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(function () {
    console.log("Success: Connected to MongoDB");
  })
  .catch(function (err) {
    console.log("Failure: could not connect to MongoDB", err);
  });

// import the model
const BucketlistModel = require("./models/BucketlistModel");

// create middleware that allows us to read the body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// allow any browser to access our API
app.use(cors());

// root route
app.get("/", function (req, res) {
  res.send("You have reached the BucketList API running on port " + PORT);
});

// create a goal - POST / CREATE
app.post("/goals", function (req, res) {
  const { goal } = req.body;

  if (goal) {
    const goalObject = { goal };

    BucketlistModel.create(goalObject)
      .then(function (createdGoal) {
        res
          .status(201)
          .json({ ok: true, message: "Goal created", goal: createdGoal });
      })
      .catch(function (err) {
        res
          .status(400)
          .json({ ok: false, message: "Error: Goal creation failed", err });
      });
  } else {
    res
      .status(400)
      .json({ ok: false, message: "Error: goal field is required" });
  }
});

// listen to the app
app.listen(PORT, function () {
  console.log(`API Server is running on port ${PORT}`);
});
