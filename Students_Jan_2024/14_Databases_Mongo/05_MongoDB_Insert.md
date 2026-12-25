[Back to Goals](./00_goals.md)

# Mongo - INSERT/CREATE

In MongoDB, the `insert` or `create` operation is used to add new documents (records) to a collection. Each document in MongoDB is a JSON-like object containing key-value pairs.

Let's break down the process of inserting documents into a MongoDB collection:

1. `Connect to MongoDB:` First, you need to establish a connection to your MongoDB server. You can do this using various MongoDB client libraries or tools. Howerver, please use the connection that was created in the previous [MongoDB Connect](./03_MongoDB_Connect.md) lesson.

1. `Select Database:` Once connected, you'll need to select the database where you want to insert the documents. Many documents of the same type form a collection. Many collections form a database.

1. `Select Collection:` After selecting the database, you'll choose the collection where you want to insert the documents. Collections are analogous to tables in relational databases but are schema-less. That is, documents in a collection do not need to have the same fields or structure.

4. `Insert Documents:` Now, you can insert documents into the selected collection using the `insertOne()` or `insertMany()` methods. These methods accept JSON-like objects representing the documents you want to insert.


Let's first focus on the `insertOne()` method.

### insertOne()

1. Navigate to your recently created database and then your `students` collection.

1. Right click on `students` and choose `insert document`. You should see the following tab/pane open up:

    <img src="./assets/MongoDB_Insert.png" alt="mongo view" style="width: 100%;"> 

Remove the boilerplate code as we will learn from scratch.

To create one document using MongoDB for VS Code extension, you must first target the current database you want to use.

```js
use(`your_database_name`)
```

Then you must target the collection you want to insert the document into. The following syntax targets the collection and allows for ONE document to be inserted into it. 

```js
db.collection_name.insertOne({
    // key:value pairs go here
});
```

Just like before when you created your DB and collection when ready to insert click the play button in the top right of the tab/pane.

BUT as you see there is no data in the example code, so let's add a few `key:value` pairs for a student.

### Mini Homework

**Insert a Single Document**

1. Insert a new document into the `students` collection. This is will a new student, give the student a name, age and an email address. 

1. Repeat the process and insert another student into the `students` collection. 

## insertMany()

We've seen how to insert a single new document, but let's now look at how to insert more than one at a time. 

Using the same tab/pane commment out the code for inserting one document. 

To create many documents the syntax needs to be tweaked a little. Take a look at the following example. 

```js
db.collection_name.insertMany([
    // what goes here?
]);
```

Notice with `insertMany`, we are not passing in a single object but instead an array. This array will hold multiple objects, each with their respective `key:value` pairs.

```js
db.collection_name.insertMany([
    {
        // key:value pairs go here
    },
    {
        // key:value pairs go here
    }
]);
```
Let's try and add multiple students to the collection.

### Mini Homework
1. Insert 2 new documents into the `students` collection using `insertMany()`. These students should have names, ages and an email addresses. 

1. Insert 3 more students into the `students` collection. using `insertMany()`. Again give the students names, ages, and email addresses. 


For any additional inquiries into `insertOne()` and `insertMany()` please reference the [Official Documenation](https://www.mongodb.com/docs/mongodb-vscode/create-document-playground/)

 

---
---