[Back to Goals](./00_goals.md)

# Mongo - DELETE

MongoDB provides two main methods to delete documents from a collection: `deleteOne()` and `deleteMany()`. 

Let us first take a looke at the `deleteOne()` method:

### deleteOne()

The syntax for the `deleteOne()` method is as follows:

```js
db.collection_name.deleteOne(filter, options);
```

The `deleteOne()` method deletes the first document that matches the query criteria in the `filter` document. If no documents match the criteria, no documents are deleted. The method returns a `DeleteResult` object that contains the status of the operation.

Here is an example:

```js
db.collection_name.deleteOne({ score: '86' });
```

In this example, `deleteOne()` deletes the first document where the field 'score' has a value of '86'.

The following are some of the **options** that can be used with the `deleteOne()` method:

- `collation:` This option allows you to specify language-specific rules for string comparison, such as rules for lettercase and accent marks.
- `hint:` This option allows you to force MongoDB to use a specific index for the operation.
- `writeConcern:` This option allows you to specify the level of acknowledgment requested from MongoDB for write operations.

### deleteMany()

The syntax of deleteMany() is the same as deleteOne() but it deletes all documents that match the query criteria. If no documents match the criteria, no documents are deleted. 

```js
db.collection_name.deleteMany({ average: { $lt: 70 } });
```

In this example, `deleteMany()` deletes all documents where the average field is less than 70.

**`Note:`** Deleting documents in MongoDB is a permanent operation and cannot be undone. Therefore, you should always be careful when constructing your delete queries to avoid deleting the wrong documents. It's a good practice to test your queries using the `find()` method before running a delete operation to ensure they match the correct documents.

### Mini Homework

1. Insert the following student names, ages, and scores
    - Tony, 24, 70
    - Cassie, 67, 89
    - Amanda, 33, 91
    - Julian, 17, 70
    - Carter, 22, 72

1. Delete the first document where the name field is `'Julian'`. Check the result and observe that only one document was deleted.

1. Delete all documents where the score field is less than `91`. Check the result and observe that all matching documents were deleted.

1. Insert 4 more students with the following criteria: name, age, score, and grade
    - Charlie, 24, 76, C
    - Dave, 67, 32,  F
    - Grace, 17, 87, B
    - Frank, 22, 35, F

1. Update Amanda's document so that she has a letter grade of `'A'`

1. Delete the first document where the grade field is `'C'`. Check the result and observe that only one document was deleted.

1. Delete all documents where the grade field is `'F'`. Check the result and observe that all matching documents were deleted.

---
---