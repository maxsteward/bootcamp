[Back to Goals](./00_goals.md)

## Mongoose Connection

With Mongoose installed, let us discuss how to actually connect to MongoDB using our basic server and the Mongoose package.

### mongoose.connect()

`mongoose.connect()` is a function in Mongoose that is used to create a default connection to a MongoDB Database. 

Here is the basic syntax:

```js
mongoose.connect(uri, options, callback);
```

#### mongoose.connect Parameters

- `uri`: This is a string that represents the URI of the MongoDB Database we want to connect to. The URI could be a localhost, a MongoDB Atlas link, or any other MongoDB server link. In our case use the following: `mongodb://mongodb.accsoftwarebootcamp.com:27017`

- `options:` This is an optional object parameter that allows you to specify options for the connection. Some of the options include:

    - `useNewUrlParser:` This is a flag that uses the new MongoDB Node.js driver behind the scenes, which has a new connection management engine. It's recommended to set this flag to `true`.

    - `useUnifiedTopology:` This is another flag related to the MongoDB Node.js driver. It uses a new topology engine, which is expected to be the default in the future. It's recommended to set this flag to `true`.

    - `useCreateIndex and useFindAndModify:` These flags are used to handle deprecation warnings.

- `callback:` This is an optional function parameter that will be executed when the connection is either successfully opened or there's an error. The callback function takes two parameters: `error` and `response`.

For our connection we will use a URI and a custom options object. But before we can dive into our connection further we need to discuss security and something called `.env`.

## .env

When connecting to a MongoDB database using Mongoose, you typically need a connection string. This string may include a username and password, which are sensitive details you wouldn't want to expose those in your code. This is where `.env` files come in handy.

`.env` files are a type of configuration file in NodeJS used to store environment variables. These variables often include sensitive information such as database URLs, API keys, or passwords. By storing these values in environment variables, you can keep sensitive data out of your code. These allow the system engineers, or deployment or devops personnel to set the environment variables on the server where the application is deployed, without having to change the code itself. This is a best practice for security and for keeping your codebase clean and maintainable.

In order to utilize `.env` we need to install a package called `dotenv` via npm. The `dotenv` package will allow us to read the `.env` file and set the environment variables within our code.

```js
npm i dotenv
```

In order to use a `.env` you must require it like most packages. The `require` statement should at the top of your server file, returns a config function that can be called to load the environment variables into the `process.env` object. We will do that as follows:

```js
require("dotenv").config()
```

Once installed and required you can create a new file in the root of your application simply called `.env`. This file will hold variables for our connection string, like our URI, database name, username and password. This is all sensitive information we do not want available out in the open for all to see. 

For now let us assume we have a `.env` setup already. Let us look now into how we set up our connection object.

## Connection Object

The connection object or (options) will be the source authentication to our connection string. It needs to have 3 main `key:value` pairs, `authSource`, `user`, and `pass`.  `authSource` is the database which provides us the login information to connect to our MongoDB instance, `user` is the username and `pass` is the password.

Here is an example:

```js 
const { URI, DB, DB_PASS, DB_USER } = process.env;
const url = `${URI}/${DB}`;

const connectionObject = {
    authSource: "admin",
    user: DB_USER,
    pass: DB_PASS
}
```
In the example above `user` and `pass` have values that will be destructured from our `process.env` object. `url` is a concatination of the `uri` and `database` name.


## Connecting to MongoDB using Mongoose

We have created a proper `url` and `connection object`, our final step is to combine all the pieces.

```js
mongoose.connect(url, connectionObject)
```

As of version 4.1.0 of mongoose, the `.connect()` function requires a promise to be returned. As is such we need to add a additional `.then()` and `.catch()` to our `.connect()` function. If the connection is successful, a message is logged to the console indicating the successful connection. If there's an error, the error is caught and logged to the console.

```js
mongoose
  .connect(url, connectionObject)
  .then(() => console.log(`Connected to ${DB} db`))
  .catch((err) => console.log(`Error connecting to ${DB} db:`, err));
```

For the full code example, see below:

```js
require("dotenv").config();
const mongoose = require("mongoose");

const { URI, DB, DB_PASS, DB_USER } = process.env;
const url = `${URI}/${DB}`;

const connectionObject = {
  authSource: 'admin'
  user: DB_USER,
  pass: DB_PASS
}

mongoose
  .connect(url, connectionObject)
  .then(() => console.log(`Connected to ${DB} db`))
  .catch((err) => console.log(`Error connecting to ${DB} db:`, err));
```

And an example of a `.env` file:

```js
URI=mongodb://mongodb.accsoftwarebootcamp.com:27017
DB=database_jsc // replace with your database name
DB_USER=your_username // replace with your username
DB_PASS=your_password // replace with your password
```

Fire up the server and you should see a message in the console indicating a successful connection to the database.

---
---