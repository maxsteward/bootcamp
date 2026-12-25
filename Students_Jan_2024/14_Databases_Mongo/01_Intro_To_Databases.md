[Back to Goals](./00_goals.md)

# Databases

## What are databases?

They are amazing piece of technology that are used to store almost all the data for an application. They are used to store data in a structured way so that it can be easily accessed, managed, and updated.  

## Physical Storage

Before computers, we stored data in paper files, physical folders or in ledgers. The limitations were:

- difficult to find data
- difficult to update data
- difficult to share data
- impossible to share with websites (people in different locations)
- difficult to back up data (fire, flood, theft)
- difficult to scale data (more data, more people, more locations)

## Digital Storage

As such, it was a matter of time before we started to store data in a digital format. In this format, we started with storing data in text files. This was a step in the right direction, but it was still difficult to find, update, share, and back up data. As the quantity of data grew, it became difficult to manage and scale. As a thought experiment consider that Google's data grows by 20 petabytes a day. That is 20,000 terabytes a day.

Even small sized businesses can generate a lot of data. For example, a small business with 100 employees can generate 10 terabytes of data in a year. Think about products, sales, customers, employees, and more.  Each of these categories need to be tracked and managed.

In response to these problems, humans have developed many strategies to store data. The most common strategy is to use a database management system (DBMS).




## Brief History of Databases

Databases have a long history that dates back to the 1960s. Here's a brief overview:

1. **1960s: Hierarchical and Network Databases**
   The first type of database was the hierarchical database, which was essentially a tree of records. IBM's Information Management System (IMS) is an example. Network databases were also developed during this time, which allowed children to have multiple parents, forming a web-like structure of data.

2. **1970s: Relational Databases**
   The concept of relational databases was introduced by E.F. Codd at IBM in 1970. This model organizes data into tables that are related, and allows for data to be linked based on common keys. SQL (Structured Query Language) was also developed during this period, which is a language used to interact with relational databases.

3. **1980s: Object-Oriented Databases**
   With the rise of object-oriented programming languages, object-oriented databases emerged. These databases allowed developers to store objects directly into the database. Some examples of these databases include GemStone and ObjectStore.

4. **1990s: Online Processing & Data Warehousing**
   The rise of the internet led to the development of online transaction processing (OLTP) databases. In OLTP databases, each transaction was fully described and stored in a record in a table. For example, a sale was tracked by multiple attributes:
   
   - Date
   - Time
   - Items included
   - Quantity
   - Price
   - Customer
   - Salesperson
   - Payment method
   - Discounts
   - Final Payment Amount
   - Etc.

   Data warehousing also became popular, which involved storing and analyzing large amounts of data in a way where we could look at the data from different angles. Most commonly you could look at transactional data from a business focus perspective (sales, marketing, finance, etc.) or you can look at it by time slices. You could not only see inventory as of now, but also as of last year, last month, last week, etc.

5. **2000s: NoSQL Databases**
   As the volume of data grew exponentially, NoSQL databases emerged. These databases are capable of handling large amounts of unstructured or semi-structured data and are known for their scalability and flexibility. Examples include MongoDB, Cassandra, and Redis.

   **Note**: What is "structured" data mean? It is data that is organized in a way that is easy to read and understand. For example, a table of data is structured. What is "unstructured" data? It is data that is not organized in a way that is easy to read and understand. For example, a paragraph of text is unstructured. What is "semi-structured" data? It is data that is organized in a way that is easy to read and understand, but it is not organized in a way that is easy to query. For example, a JSON object is semi-structured.

6. **2010s: NewSQL and Cloud Databases**
   NewSQL databases tried to combine the benefits of NoSQL (scalability and flexibility) with the benefits of Relational Databases (ACID compliance, we shall learn about this later). Cloud databases also became popular, with services like Amazon RDS and Google Cloud BigTable providing managed database services.

7. **Present: Real-time and Graph Databases**
   Today, there's a growing demand for real-time databases that can process data at high speeds, and graph databases that can handle complex relationships between data. There are databases that can handle data that is useful only as a stream of data, e.g. stock market data, weather data, etc that can be tracked by Cloud services like Kafka, AWS Kinesis, etc.

## Database Management Systems

In response to these problems, in the paper or unstructured data, humans developed the above strategies to store data. The most common strategy is to use a database management system (DBMS) which includes storage, retrieval and tools needed to manage the data and the storage structures (files) that store the data. These DBMS strive to be:

 - reliable (high uptime)
 - secure (data is not lost or read by unauthorized people)
 - able to provide single version of truth
 - able to offer fast response
 - used by many end users (concurrent users, i.e. multiple people trying to change/read data at the same time)
 - often used for heavy number crunching
 - usually in the back-end

For example, what would our Bucketlist data look like if we were to store it in a table? It would look something like this:

<img src="./assets/tableImage.png" width="60%" style="border:1px solid black">

This is a well known table structure. It is called a relational table.  It provides structure to our data, hence this is found in a structured database.

If we wanted to add another piece of information to this table, we would not be able to do something like this ...

<img src="./assets/tableImage2.png" width="60%" style="border:1px solid black">

... unless a database administrator adds another column to the table.

When we talk about using structured tables we also imply that we need some kind of structured language that allows the users (developers) to get the data in a form that they choose. IN relational DBMS this is often referred to as `SQL (Structured Query Language)`. 

Examples of database management systems that use SQL include (but not limited to):

  - Oracle SQL
  - MySQL
  - IBM DB2
  - PostgreSQL
  - Microsoft SQL Server

We will go into more details about SQL in the next database module.


## NoSQL vs SQL

We will be learning the NoSQL DBMS called MongoDB. 

NodeJS has evolved to work very well with MongoDB, although any SQL database such as Postgres or MySQL would work with NodeJS too. Some of Node adoption success came because of the launch of MongoDB's connection library called Mongoose (2010-2011). Mongoose is a library that allows us to connect our `app.js` node program to MongoDB and use it.

The success of MongoDB is significant because Amazon (AWS) sees it as a threat. Amazon recently made DocumentDB, which is meant to compete with MongoDB:

https://aws.amazon.com/documentdb/

Which companies use MongoDB?

https://www.mongodb.com/who-uses-mongodb


## Various Types of Databases Available Today

Understanding the different types of databases can help in selecting the right one for specific needs. Here are some common types:

<img src="./assets/types_of_dbs.gif" width="80%" style="border:1px solid black">


1. Relational Databases (RDBMS):
   - Structured around tables with rows and columns.
   - Utilize SQL (Structured Query Language) for querying and managing data.
   - Examples include MySQL, PostgreSQL, Oracle Database.

1. NoSQL Databases:
   - Designed for handling unstructured or semi-structured data.
   - Flexible schema or schema-less.
   - Types include document-oriented (MongoDB), key-value stores (Redis), column-oriented (Cassandra), and graph databases (Neo4j).

1. Object-Oriented Databases (OODBMS):
   - Store data as objects, which include data fields and methods.
   - Well-suited for object-oriented programming paradigms.
   - Examples include db4o, ObjectDB.

1. Graph Databases:
   - Specifically designed to handle data whose relations are represented in a graph format.
   - Efficiently query complex relationships between entities.
   - Neo4j is a prominent example.

1. In-Memory Databases:
   - Entire dataset resides in memory for faster access.
   - Ideal for applications requiring low latency and high throughput.
   - Examples include Redis, Memcached.

1. Time-Series Databases:
   - Optimized for storing and querying time-stamped data points.
   - Commonly used in applications dealing with IoT, financial data, and monitoring systems.
   - InfluxDB, Prometheus are pointspular choices.

1. Spatial Databases:
   - Designed to store and query data with a spatial aspect, such as maps, geographic information systems (GIS), and GPS data.
   - PostGIS, Oracle Spatial are widely used.

1. Cloud Databases:
   - Hosted on cloud platforms, offering scalability, reliability, and ease of management.
   - Examples include Amazon RDS, Google Cloud SQL, Microsoft Azure SQL Database.

Each type of database has its strengths and weaknesses, making it essential to choose the right one based on the specific requirements of the application or system being developed. Understanding these different types empowers developers and businesses to make informed decisions in managing their data effectively.

---
---