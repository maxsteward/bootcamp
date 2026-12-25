[Back to Goals](./00_goals.md)

# Mongoose

Mongoose is a powerful library that provides a solution for managing and manipulating data in MongoDB from your JavaScript code run by NodeJS. It acts as an intermediary between your Node.js application and MongoDB database, allowing you to model and manipulate your data as your requirements require.

## Object Data Modeling (ODM)

Mongoose is often referred to as an Object Data Modeling (ODM) library. This means it provides a representation of the data in the database using objects and provides a way to translate between objects in code and the representation of those objects in MongoDB.

## Why Use an ODM?

ODMs like Mongoose provide several advantages:

- `Schema Definition:` While MongoDB is schema-less, Mongoose allows you to define schemas for your collections. A schema is a configuration object for a Mongoose model. Schemas not only define the structure and field types, but can also define static or instance methods, compound indexes, plugins, and middleware. We'll learn more about schemas soon.

- `Data Validation:` Mongoose provides built-in data validation. You can define custom validation rules or use built-in validators. This ensures that the data you're storing fits the format you expect.

- `Query Building:` Mongoose provides a powerful query API with a lot of flexibility. This makes it easier to construct complex queries against your database.

- `Middleware:` Mongoose allows you to define middleware functions that execute pre and post certain events, such as saving a document.

- `Easy Integration with Node.js:` Mongoose is designed to work seamlessly with Node.js, making it easy to integrate with your Node.js applications.


## How Does Mongoose Work as an ODM?

Below is a simplified view of how it works:

1. You define a schema for your data. This schema maps to a MongoDB collection and defines the shape of the documents which will be written to that collection.

1. You create a model from your schema. This model object has a constructor that you use to create instances of your data in the database. The instalnce of the data appears as a new collection in the database. Models also provide a way of querying and manipulating your data in the MongoDB database.

1. You create and manipulate instances of your models. Mongoose helps you to validate your data before saving it to the database by evaluating the data you provide against the schema you defined earlier.

1. You use Mongoose's API to query and manipulate your data. Mongoose translates your commands into MongoDB commands and sends them to the database. As a developer, you don't need to know the details of the MongoDB commands, only those of the Mongoose commands.

1. Mongoose retrieves and translates the results of your queries into JavaScript objects. It follows a Promise-based approach, so you can use `async/await` or `.then()` to handle the results of your queries.

---
---