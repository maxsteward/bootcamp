// schema:
// Bring in Mongoose to help us talk to MongoDB
const mongoose = require("mongoose");

// We're creating a blueprint for our messages
const messageSchema = new mongoose.Schema({
  // This is where we store the user's name, gotta have it
  username: { type: String, required: true },
  // Every message needs a snazzy title, can't skip this
  title: { type: String, required: true },
  // Here's the juicy content of the message, also making it mandatory
  content: { type: String, required: true },
  // Receipts! When did they post? I'll auto-set the time for them w/ Date.now
  timestamp: { type: Date, default: Date.now, required: true },
});

// Create a model (factory) from the schema (blueprint)
const Message = mongoose.model("Message", messageSchema);

// Share our fancy Message model with the rest of the app
module.exports = Message;
