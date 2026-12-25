// Require express and initialize it
const express = require("express");
const app = express();

// Declare a port variable
const PORT = process.env.PORT || 3000;

// Require socket.io and pass the server object to it

const serverObj = app.listen(PORT, () =>
  console.log(`App listening on PORT: ${PORT}`)
);
const io = require("socket.io")(serverObj);

// console.log(serverObj);
// Tell our app to use our client folder as static code
app.use(express.static("client"));

// Create a socket io connection and handle emissions
// that are received or to be sent out

io.on("connection", (socket) => {
  console.log("A New User Connected");
});
