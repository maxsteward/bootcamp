[Back to Goals](./00_goals.md)

## Mongo Shell Homework

The mongo shell is a tool that allows you to interact with your MongoDB database from the command line. It allows you to perform a wide range of operations on your database, including querying, updating, and deleting data, as well as creating and modifying collections and databases.

In earlier releases of MongoDB, the `mongo` shell was the primary way to interact with the database.

In more recent releases, MongoDB has introduced a new shell called `mongosh`. This new shell is designed to be more user-friendly and provides a more modern and intuitive interface for interacting with your database.

We shall cover use of mongo shell in in the class room. 

### Homework

1. Install mongosh on your computer. You can download it from the [MongoDB website](https://www.mongodb.com/try/download/shell).

1. From your MongoDB VSCode Extension, right-click on your connection object and select "Launch MongoDB Shell". This will open the mongo shell in your terminal. It will connect by default with the `test` database.

1. We can change the connection by using the `use` command. For example, to connect to the `sample_airbnb` database, you would use the following command:

```bash
use sample_airbnb
```

1. To exit the mongo shell, use the `exit` command.

1. To view the databases available, use the `show dbs` command. This will display a list of all the databases available on your MongoDB server.

1. To view the collections in a database, use the `show collections` command. This will display a list of all the collections in the current database.

2. To view the documents in a collection, use the `db.collection.find()` command.


---
---