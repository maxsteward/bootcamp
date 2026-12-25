// const express = require("express");
// const cors = require('cors');
// const app = express();

// const PORT = process.env.PORT || 3000;

// // create middleware that allows us to read the body
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cors())

// let bucketListArray = [
//   { id: 1, description: "Backpack New Zealand", isComplete: false },
//   { id: 2, description: "Train ride", isComplete: false },
//   { id: 3, description: "Visit Canada", isComplete: false },
// ];

// app.get("/bucket", (req, res) => {
//   res.json(bucketListArray);
// });

// app.get("/", (req, res) => {
//   res.send("test test 123");
// });

// app.get("/bucket", (req, res) => {
//   res.send("bucket test 123");
// });

// app.post(
//   "/bucket",
//   function (req, res) {
//     if (!req.body.description || typeof req.body.description !== "string") {
//       res.status(400).json({
//         error: "Descriptive error goes here",
//       });
//     }

//     let newItem = {
//       id: Date.now(),
//       description: req.body.description,
//       isComplete: false,
//     };
//     bucketListArray.push(newItem);
//     res.json(bucketListArray);
//   },

//   app.put("/bucket/:id", (req, res) => {
//     // step 1: find the id
//     let newId = req.params.id - 0;
//     // step 2: find the object
//     let foundItem = bucketListArray.find(function (itemObj) {
//       return itemObj.id === newId;
//     });

//     foundItem.isComplete = !foundItem.isComplete;

//     res.json(foundItem);
//   }),

//   app.delete()

//   app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
// );

// import the libraries
const express = require("express");
const cors = require("cors");
// create the express app object
const app = express();
// create PORT
const PORT = process.env.PORT || 3000;

// create middleware that allows us to read the body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// allow any browser to access our API
app.use(cors());

// our data
const bucketListArray = [
  { id: 1, description: "Backpack New Zealand", isComplete: false },
  { id: 2, description: "Train ride", isComplete: false },
  { id: 3, description: "Visit Canada", isComplete: false },
];

// root route
app.get("/", function (req, res) {
  res.send("You have reached the BucketList API running on port " + PORT);
});

// READ
app.get("/bucket", function (req, res) {
  res.json(bucketListArray);
});

// CREATE
app.post("/bucket", function (req, res) {
  // STEPS:
  // 0. Check for valid input
  if (!req.body.description || typeof req.body.description !== "string") {
    res.status(400).json({
      error: "Need a valid description as a string!!",
    });
  }
  // 1. get the body
  // Q. What data would you send to this route?
  let newItem = {
    id: Date.now(),
    description: req.body.description,
    isComplete: false,
  };
  // 2. attach newItem to the array
  bucketListArray.push(newItem);
  // 3. send the array back to the client
  res.json(bucketListArray);
});

// UPDATE
app.put("/bucket/:id", function (req, res) {
  // 1. find the id
  console.log(typeof req.params.id);
  let newId = req.params.id - 0;
  // 2. find the object
  let foundItem = bucketListArray.find(function (itemObj) {
    return itemObj.id === newId;
  });

  // 3. change isComplete
  foundItem.isComplete = !foundItem.isComplete;

  // 4. send the item back
  res.json(foundItem);
});

// DELETE
app.delete("/bucket/:id", (request, response) => {
  //parseInt will convert to a number
  const id = parseInt(request.params.id);
  //filter out the item to delete. filter created a copy and then we assigned it back to the array
  bucketListArray = bucketListArray.filter(function (item) {
    //every function should return something
    return item.id != id;
  });
  //send response back
  response.json({ message: "item deleted" });
});

// start the express listener
app.listen(PORT, function () {
  console.log(`Bucketlist API started on port ${PORT}`);
});
