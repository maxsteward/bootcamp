const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

// root route
// app.get("/", (req, res) => {
//   console.log("Redirecting to /home");
//   res.redirect("/home");
// });

app.get("/home", (req, res) => {
  res.send("Welcome to the home page!");
});

// app.get("/users/:userid", (req, res) => {
//   console.log("Request parameters are: ", req.params);
//   const { userid } = req.params;
//   res.send(`User ID: ${userid}`);
// });

app.get("/ransomenote", (req, res) => {
  const { name, bankBalance } = req.query;

  res.send(`Hey ${name}, give me ${bankBalance}. I know you have it!`);
});

app.get("/ransomnote/name/:name/bankBalance/:bankBalance", (req, res) => {
  const { name, bankBalance } = req.params;

  res.send(`Hey ${name}, give me $${bankBalance}. I know you have it!`);
});

// app.get("/order/:breakfast", (req, res) => {
//   const comments = {
//     eggs: "Scrambled please",
//     toast: "With butter please",
//     juice: "Orange please",
//   };
//   const food = req.params.breakfast;
//   const comment = comments[food] || "Not on the menu";
//   res.send(comment);
// });

// 'conclusion'
app.listen(PORT, () => console.log(`This server is running on port ${PORT}`));
