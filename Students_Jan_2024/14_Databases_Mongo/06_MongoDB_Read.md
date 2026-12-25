[Back to Goals](./00_goals.md)

# Mongo - READ

In MongoDB, you can read (retrieve) documents in a collection using the `find()` method. The `find()` method returns all documents in a collection that match the query parameters. If you don't provide any parameters, `find()` returns all documents in the collection.

Navigate to your `students` collection in the Mongo for VS Code extension. Right click on `Documents` and choose Search for Documents.

You should see a new tab/pane pop up that looks like the following:

<img src="./assets/MongoDB_FindMethod.png" alt="mongo view" style="width: 80%;"> 

Remove the `find()` code starting on line 9, we will start from scratch to gain a better understanding. 

## find()

We use the `.find()` method on a collection to find ALL the documents it holds:

```js
// Search for documents in the current collection.
db.collection_name.find()
```
- `db:` Refers to the current database.
- `collection_name:` The name of the collection from which you want to retrieve documents.

### Mini Homework

In the previous readings you were tasked with inserting new student documents into your `students` collection. 

Try it out for yourself, use the .find() method to READ all of the documents in the collection. 

## find() with query parameters

The `find()` method can take two parameters: a query object and a projection object. Let's first learn about the query object.


### Query Object

The query object specifies the criteria for the search. It can include various operators to form complex queries. Here are some examples:

Equality Operator: `{key: value}`
```js 
db.collection_name.find({score: 100})
// This will find all documents that have a score of 100.
```

Less than: `{key: {$lt: value}}`
```js 
db.collection_name.find({score: {$lt: 80}})
// This will find all documents that have a score less than 80.
```

Greater than: `{key: {$gt: value}}`
```js 
db.collection_name.find({score: {$gt: 35}})
// This will find all documents that have a score greater than 35.
```

In: `{key: {$in: [value1, value2, ...]}}`
```js 
db.collection_name.find({name: {$in: ["Tom", "Jerry"]}})
// This will find all documents whose name is either "Tom" or "Jerry"
```

#### Mini Homework

1. Insert 9 new students into your collection. 
    - Give 3 students the name of "Alex" with an "age" between 18 and 25. 
    - Give 3 students the name of "Troy" with an "age" between 30 and 55. 
    - Give 3 students the name of "April" with an "age" between 60 and 85. 
    - Make sure each student has a unique age

1. Find all the students with the name of "April"

1. Find all the students with an age less than 60. 

1. Find all the students with an age greater than 25. 

1. Find all the students with age greater than 25 and less than 60.

1. Find all students with the name "Troy" and "April".

### Projection Object

The projection object specifies which fields to include or exclude in the returned documents. By default, all fields are included except for the `_id` field, which must be explicitly excluded if you don't want it. Below are examples for both cases:

Include specific Field: `{field1: 1, field2: 2, ...}`
```js
db.collection_name.find({}, {average: 1, score: 1})
// This will return only the average and score field for all documents.
```

Exclude Specific Field: `{field1: 0, field2: 0, ...}`
```js
db.collection_name.find({}, {average: 0, score: 0})
// This will return all fields EXCEPT average and score for all documents.
```

**`Note:`** In the projection object, you can either include fields or exclude fields, but not both (except for the `_id` field, which can be excluded in an inclusion projection).

These are just a few examples of what you can do with the `find()` function in MongoDB. There are many more operators and options available, which you can find in the [MongoDB documentation](https://www.mongodb.com/docs/manual/reference/method/db.collection.find/).

---
---