[Back to Goals](./00_goals.md)

# Mongo - UPDATE

In MongoDB, the `updateOne()` and `updateMany()` methods are used to update documents in a collection. The `updateOne()` method updates a single document, while `updateMany()` can update multiple documents at once.


### updateOne()

Let's first break down the structure of the `update()` method:

```js
db.collection_name.update(query, update, options);
```

Here's a breakdown of the parameters:

- `query:` This is a filter that selects the document to update. It uses the same query selectors as the `find()` method.

- `update:` This specifies the modifications to be made. It must be an update document defining the update operations to perform, or a replacement document.

- `options:` These are optional settings. Here are some of them:
    - `upsert:` If set to true, creates a new document when no document matches the query criteria.
    - `multi:` If set to true, updates multiple documents that meet the query criteria. If set to false, updates one document.
    - `writeConcern:` An object expressing the write concern, which is the level and timing of acknowledgment requested from MongoDB for write operations.

### Update Operators

The `update` parameter uses update operators to specify the modifications. Here are some common update operators:

- `$set:` Sets the value of a field in a document.
- `$unset:` Removes the specified field from a document.
- `$inc:` Increments the value of the field by the specified amount.
- `$mul:` Multiplies the value of the field by the specified amount.
- `$rename:` Renames a field.

`$set:` This operator replaces the value of a field with the specified value.
```js
db.collection_name.updateOne({name: "Edward"}, {$set: {score: 60}})
```

`$unset:` This operator removes the specified field from a document.
```js
db.collection_name.updateOne({name: "Edward"}, {$unset: {score: ""}})
```

`$inc:` This operator increments a field by a specified value.
```js
db.collection_name.updateOne({name: "Edward"}, {$inc: {score: 10}})
```

### Options

The options parameter is optional and allows for additional settings. Some of the options include:

- `upsert:` If true, a new document is created if no document matches the query.

- `multi:` If true, all documents that match the query are updated.

## updateMany()

The `updateMany()` method in MongoDB is used to update all documents that match the criteria specified in the query. It's similar to `updateOne()`, but instead of only updating a single document, it updates multiple documents.

Here's the basic syntax:

```js
db.collection_name.updateMany(filter, update, options)
```
- `filter:` This is the criteria to determine which documents to update. It uses the same query selectors as the `find()` method.
- `update:` It is the same as with `updateOne()`, it uses update operators like `$set`, `$inc`, etc. 
- `options:` It is the same as with `updateOne()`, the `upsert` option is commonly used. 

## Mini Homework

1. Click the "Create New Playground" button in the Mongo for VS Code extension.
    - clear the boilerplate code 
    - add the following line, and continue with step 2:
        ```js
        use('database_name');
        // Replace database_name with the name of your database.
        ```
1. Insert 4 new students into your `students` collection. 
    - Give each student a name: "Mary", "Kevin", "Vincent", and "Jack".
    - Use the following ages: 27, 34, 18, 40
    - Assign a grade(1-12) for each student. 

1. Update Mary's age to 36.
1. Update Kevin's age to 55 and his grade to 11.
    - if you initially chose 11 use 12.
1. Increment Vincent's age to 27.
1. Rename Jack's name to "Jackson".
1. Update the collection with a new student using `upsert`.
    - Name is Randy
    - Age is 12
    - Grade is 7

---
---