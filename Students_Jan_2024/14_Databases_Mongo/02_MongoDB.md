[Back to Goals](./00_goals.md)

# MongoDB

Mongo (shortened for MongoDB) is one of the NoSQL databases which allows for flexible schemas (a schema represents the structure or a pattern of how data is stored).  With MongoDB, as there is no schema on the database server, it is possible to write a variety of data structures to it.

Mongo stores data, not in tables, but in objects comprised of `key: value` (sometimes called `name: value`) pairs. This is a structure you are already very familiar with. And since there is no table structures involved, instinct may then imply that the `'No'` in NoSql stands for 'No SQL.'

In Mongo, data is physically stored as JSON like structure called BSON (or binary JSON, which is very compact). It is easy to create, read and write to the data documents using JavaScript and NodeJS. Storage of documents are also scaleable to very large data sets.

The schema flexibility comes at a big cost. If different datasets follow different structures, it becomes difficult to query them. In the Bucketlist example shown above, it would be difficult to filter the items based on creation date, since the first 3 items don't have a `createdOn` within them.

This is incorrect. What the NoSQL stands for is `Not Only SQL`. That implies there are other database structure types within the NoSQL category, including key:value datastores like Redis and Graph databases like Neo4J and AWS Neptune.

The way the data is structured needs to be explored further.

---

## MongoDB Structure

Above, you saw how a standard structured table might look with our Bucketlist Items data. But how would it look with Mongo?

Data is stored in an object with `name: value` pairs. In Mongo, this is called a "document".  For example,

```js
    {  
        id:	1,
        description: "Backpack New Zealand",
        isComplete:	false
    }
```

In a SQL table, each of the following lines starting with 1, 2 and 3 would be called a `record` or `row`.

| ID | Description           | isComplete |
| -  | --------------------- | ---------- |
| 1  | Backpack New Zealand  | false      |
| 2  | Learn PostgreSQL      | false      |
| 3  | Hike Mt. Rainier      | false      |

In Mongo, multiple "documents" are combined into a "collection", with is Mongo equivalent for a SQL "table". The above table with 3 records would be a collection in Mongo as follows:

```js
  {  
      id: 1,
      description: "Backpack New Zealand",
      isComplete: false
  },
  {  
      id: 2,
      description: "Learn PostgreSQL",
      isComplete: false
  },
  {  
      id: 3,
      description: "Hike Mt. Rainier",
      isComplete: true
  }
```

If we wanted to add a creation date to our table, this is not possible without the DBA (DataBase Administrator) going in and adding a `createdOn` column as follows:

| ID | Description           | isComplete | createdOn |
| -  | --------------------- | ---------- | --------- |
| 1  | Backpack New Zealand  | false      |           |
| 2  | Learn PostgreSQL      | false      |           |
| 3  | Hike Mt. Rainier      | false      | 12/1/2019 |

However, with Mongo, all we do is add the name: value pair just like we do with javascript objects, in the next addition to the collection:

```js
  {  
      id:	3,
      description: "Hike Mt. Rainier",
      isComplete: true,
      createdOn: Date("12/1/2019")
  }
```

The drawback would be on the way we would attempt to do a search. What if we wanted to find all the items created before year 2020. Might be more of a challenge. How would we treat all the documents that do not have this `createdOn` attribute? Here we do not know when these records were created. Should we include them in our search results?  Or exclude them?

With a structured language like SQL, there are constraints on what can be added to each column and what is the relationship between the tables. Also, with SQL, when creating new rows, they must align perfectly with the columns and their data types. This is not the case with Mongo.

For example, our tables have `id`, `description`, and `isComplete` columns to hold specific data types - number, string and boolean. If we were to insert these documents in Mongo, we can insert them with all three attributes, or two, or just one attribute. We can add a 4th and 5th attribute if we wanted. We can insert them in any order and still be able to access data accurately:

```js
    {  
        id:	1,
        description: 12345,
        isComplete:	"Learn to fly a plane",
    },
    {  
        id:	2,
        description: "Buy flowers",
        createdBy: "Joe Exemplar",
    },
    {  
        id:	3,
        isComplete:	true,
        description: true  
    }
```

In the above example, note that the order of the attributes is not consistent, nor is the data type of each attribute inserted into each document.

With SQL, the values must be `id: number`, `description: string`, `isComplete: boolean`. There is NO way around this unless the DBA goes in and make changes to the database rules and constraints.

There are many NoSQL DBMS options available:

<img src="./assets/noSqlFamily.png" width="100%" style="border:1px solid black">

Note: Mongo is a document based database. 

Keep in mind:

1. Document databases are non-relational.
2. They have more flexible schema than SQL databases, because the client has the responsibility to ensure the consistency of the data. The database is pretty laissez-faire about this.
3. The downside of the flexibility is lower data quality down the road, if the clients are not built with the right data validation and error handling.
4. Data in a document may also be grouped and nested, and these are easily accessed. 

Here's an example of a nested document with another object:

```js
    {  
        id:	1,
        description: "Backpack New Zealand",
        isComplete:	false,
        details: {
            location: "New Zealand",
            duration: "2 weeks",
            type: "backpacking"
        }
    }
```

Here's an example of a nested document with an array:

```js
    {  
        id:	1,
        description: "Backpack New Zealand",
        isComplete:	false,
        details: {
            location: "New Zealand",
            duration: "2 weeks",
            type: "backpacking",
            gear: ["tent", "sleeping bag", "stove", "food"]
        }
    }
```
---
---
