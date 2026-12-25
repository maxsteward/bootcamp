// I wasn't sure if I needed a server.js file or not. This portion of the final assessment I wasn't able to complete (mongoDB)

// Import Express and Mongoose - our main tools for the job
const express = require("express");
const mongoose = require("mongoose");

// Import our Message model - our blueprint for message documents
const Message = require("./models/Message");

// Create an Express app
const app = express();
const port = 3000; // We'll run our server on port 3000

// Connection string for the remote MongoDB server
const dbUri =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/messages";

// Connect to MongoDB - this is where our data lives
mongoose
  .connect(dbUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() =>
    console.log("Connected to MongoDB - ready to store and fetch messages!")
  )
  .catch((err) => console.error("Connection to MongoDB failed:", err));

// Middleware for express
app.use(express.json());

// Route to insert new msg
app.post("/messages", async (req, res) => {
  const { username, title, content, timestamp } = req.body;
  const message = new Message({ username, title, content, timestamp });
  try {
    await message.save(); // Save new msg to db
    res.status(201).send(message); // Respond w/ new message
  } catch (error) {
    res.status(400).send(error); // basic err msg
  }
});

// Route to get all messages by a specific user
app.get("/messages/:username", async (req, res) => {
  const username = req.params.username;
  try {
    const messages = await Message.find({ username }).sort({ timestamp: -1 }); // Find msgs, sort by latest
    res.status(200).send(messages); // Send back msgs we found
  } catch (error) {
    res.status(400).send(error); // basic err msg
  }
});

// Start the Express server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port} - woot woot!`);
});
