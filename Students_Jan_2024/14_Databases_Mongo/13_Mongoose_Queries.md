[Back to Goals](./00_goals.md)

## Mongoose Queries

Queries in Mongoose allow you to interact with your MongoDB database. Mongoose provides a rich querying syntax that caters to a wide range of data manipulation needs.

Queries are performed on Models that you have created. Let us take a look at CRUD queries and how the interact with Models. 

### READ Query

Take a look at the following example for READing data from a database:

```js
const mongoose = require('mongoose');

const CatSchema = mongoose.Schema({
  name: String,
});

const CatModel = mongoose.model('Animal', CatSchema);

CatModel.find({ name: 'Jerry' })
    .then(result =>{
        console.log(result);
    })
    .catch(error =>{
        console.log("Error READing data from database: ", error)
    })
```

The Breakdown:

- We create a Schema for a Cat that has a name attribute.
- We create a Model from that Schema. `CatModel` is a model for documents in the `'animals'` collection in MongoDB.
- Each document created from the model has a name field.
- We use the `find()` method on the `CatModel` to search for all documents in the `'animals'` collection where the name is `'Jerry'`.
- The `find()` method returns a Promise, which is why `.then()` and `.catch()` are used.

### CREATE Query

Take a look at the following example for CREATEing data using Mongoose:

```js
const mongoose = require('mongoose');

const CatSchema = mongoose.Schema({
  name: String,
});

const CatModel = mongoose.model('Animal', CatSchema);

CatModel.create({name: "Tommy"})
  .then(result => {
    console.log(result);
  })
  .catch((error) => {
    console.error('Error CREATEing data for the database:', error);
  });
```

The Breakdown:

- Here we have made the schema and model. The model will be for documents in the `'animals'` collection in MongoDB.
- We use the `create()` method on the `CatModel` to create a new document in the `'animals'` collection with the name `'Tommy'`.
- The `create()` method is a shorthand for saving one or more documents to the database. It's equivalent to instantiating a document using new Model(doc) and then calling save on it. 

### UPDATE Query

Take a look at the following example for UPDATEing data in a database:

```js
const mongoose = require('mongoose');

const CatSchema = mongoose.Schema({
  name: String,
});

const CatModel = mongoose.model('Animal', CatSchema);

CatModel.updateOne({name: "Tommy"}, {name: "Charlie"})
  .then(result => {
    console.log(result);
  })
  .catch((error) => {
    console.error('Error UPDATEing data to the database:', error);
  });
```
The Breakdown:

- Here we have used the `updateOne()` method on the `CatModel` to update the first document where the name is `'Tommy`' and set name to `'Charlie'`.

- `findOneAndUpdate()` is a method that also updates the first document that matches the provided filter, but it returns the orginal document by default. We may provide an additional filter `{new: true}` to be used as well, which will return the updated document instead. We may also use a `{ upsert: true }` option to create the document if it does not exist.

### DELETE Query

Take a look at the following example for DELETEing data from a database:

```js
const mongoose = require('mongoose');

const CatSchema = mongoose.Schema({
  name: String,
});

const CatModel = mongoose.model('Animal', CatSchema);

CatModel.deleteOne({ name: 'Charlie' })
  .then(result => {
    console.log(result);
  })
  .catch((error) => {
    console.error('Error DELETEing data from the database:', error);
  });
```

The Breakdown:
- We use the `deleteOne()` method on the `CatModel` to delete the first document that matches the provided condition, in the case the name `"Charlie"`
- If you want to delete all documents that match a condition, you may use the `deleteMany()` method instead.
- The deleteOne method returns a Promise, which is why `.then()` and `.catch()` are used. 
- The `result` of the promise is an object that contains information about the operation as follows: 

- `n`: The number of documents that matched the filter. This can be `0` or `1` since `deleteOne()` deletes at most one document.

- `deletedCount`: The number of documents deleted by the operation. This can be `0` or `1`.

- `ok`: A value of `1` indicates that the operation was successful.

Here's another example:

```javascript
const result = await MyModel.deleteOne({ name: 'John Doe' });
console.log(result);
```

This might output:

```javascript
{ n: 1, ok: 1, deletedCount: 1 }
```

In this example, `n: 1` means that one document matched the filter, `ok: 1` means the operation was successful, and `deletedCount: 1` means that one document was deleted.

Depending on the situation and need Mongoose has a vast number of queries at its disposal. Please refer to the official [Mongoose Documentation](https://mongoosejs.com/docs/queries.html) for more information on queries. 

---
---