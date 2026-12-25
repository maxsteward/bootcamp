[Back to Goals](./00_goals.md)

# Mongoose Installation

So far you been working in the Mongo for VS Code extenstion. Its a good feature, but that is not how you'll be using it when it comes to creating applications. Mongoose will allow a way for you to write JavaScript code and have it interact with a database. 

Below is an Exercise that will show how to install and use Mongoose.

### 1. Initialize a Basic Server

Create a new directory and build a basic server using `npm i express`. Here is an example of basic server's code that can be run using NodeJS:

```js
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
```

With your basic server built, install the mongoose package via your terminal: 
```js
npm i mongoose
```

Require it at the top of the index.js:
```js
const mongoose = require("mongoose");
```

Verify your installation by checking the dependencies in the `package.json`:

<img src="./assets/Mongoose_Dependency.png" alt="mongo view" style="width: 80%;"> 

That's it! You've installed Mongoose and are ready to start using it to interact with your MongoDB database. 

---
---