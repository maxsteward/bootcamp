[Back to Goals](./00_goals.md)

# Mongoose Schema & Models

A Mongoose schema defines the structure of the documents within a collection in a MongoDB database. It's a blueprint for how your data should look. It defines the fields in your documents along with their types, validators, getter and setter functions, and other settings.

Here's a simple example of a Mongoose schema:
```js
const mongoose = require('mongoose');
const UserSchema = mongoose.Schema({
  name: String,
  email: String,
  password: String
});
```

Here, above, we defined a Mongoose `Schema` with three fields, all of which are suppoed to be of Mongoose defined String type:
- `name`
- `email`
- `password`

## Schema Types

Mongoose supports several types for schema fields. Here are a few:

- String
- Number
- Date
- Boolean
- Array
- ObjectId

You can define a field with a type like this:

```js
const UserSchema = new Schema({
  _id: Schema.Types.ObjectId,
  name: String,
  age: Number,
  birthday: Date,
  likesJavascript: Boolean,
  favoriteColors: [String]
});
```

As you would see above, we have defined a field `_id` with a type `Schema.Types.ObjectId`, `name` with a type `String`, `age` with a type `Number`, `birthday` with a type `Date`, `likesJavascript` with a type `Boolean`, and `favoriteColors` with a type `Array` of `String`s. In actual use, you would not define `_id` as it is automatically created by MongoDB. It has been done here for demonstration purposes.

## Validators

Mongoose schemas also allow you to define validators on your fields. Validators are functions that Mongoose runs when you try to save a document to check if the values are valid. Here are a few examples:

```js
const UserSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: {
    type: Number,
    min: 18,
    max: 120
  }
});
```

In the above example, `name` and `email` fields are required. The `email` field must be unique, and the `age` numeric value must be between 18 and 120.

The big question now is how can we create a Model with our example Schema?

### Mongoose Model

A model in Mongoose is a constructor compiled from a schema definition. It creates an instance of a model representing a document in MongoDB. The model is what we use to create, read, update, and delete documents from MongoDB.

Once we have our schema defined, we can create a model by calling `mongoose.model(collectionName, schema)`:

```js
const UserModel = mongoose.model('User', UserSchema);
```

The first argument is the singular name of the collection your model is for. Mongoose automatically looks for the plural, lowercased version of your model name in the MongoDB collection. The second argument is the schema object that was defined earlier. 

In this example, `UserModel` is a model. You can use `UserModel` to create, read, update, and delete documents in the 'users' collection in the database. The string 'User' is the singular name of the collection your model is for. Mongoose automatically looks for the plural, lowercased version of your model name in the MongoDB database, so in this case, the 'users' collection.

For example, to create a new user, you would do:

```js
const newUser = new User({
  name: 'Jonathan Lue',
  email: 'jonathan.lue@austincc.edu',
  age: 25
});

newUser.save((error, user) => {
  if (error) {
    console.error(error);
  } else {
    console.log(user);
  }
});
```

---
---