[Back to Goals](./00_goals.md)

## Introduction to Relational Databases

### Objectives

1.  Understand what a relational database is
1.  Understand the basic concepts of a relational database
1.  Understand the basic concepts of SQL

### Need for Databases

We can store data in many different ways, each having its own pros and cons. Some of the ways we can store data are:

<div style="margin: 10px 0;">
    <img src="./assets/spreadsheets.png" alt="spreadsheets image" style="margin: 5px; border: 1px solid gray; display: inline; height: 14vmin; ">
    <img src="./assets/paperfiles.jpg" alt="paper files and folders image"  style="margin: 5px;border: 1px solid gray; display: inline; height: 14vmin; " >
    <img src="./assets/electronicdbs.png" alt="electronic databases image"  style="margin: 5px;border: 1px solid gray; display: inline; height: 14vmin; " >
</div>

<div style="clear: both;"></div>

1. **Our notebooks** (not easily shareable, may be lost, hard to search)

2. **Paper files** (not easily shareable, may be lost, no one version of the truth)

3. **Electronic Spreadsheets** (not easily shareable, moderately scalable, moderate searchability)

4. **Text files** (not easily shareable, not scalable, hard to search)

5. **Databases** (easily shareable, scalable, easily searchable, cloud or network attached db's provide one version of truth)

### What is a Relational Database?

A relational database is a type of database that stores and provides access to data points that are related to one another.  The data points are organized into tables.  Each table has a unique key that identifies each row.  The tables are related to each other through the use of keys.

### Basic Concepts of a Relational Database

1. Tables

    Tables are the basic unit of storage in a relational database.  Each table has a unique name and is made up of columns and rows.  The columns are the fields of the table and the rows are the records.

1. Columns

    Each column in a table has a data type.  The data type defines the kind of data that can be stored in the column.  For example, a column might be defined as a string, a number, a date, etc. As such all the data in the column must be of the same type.

1. Rows

    Each row in a table is a record.  The record is a collection of data points that are related to each other.  For example, a row in a customer table might contain the customer's name, address, phone number, etc.

    So if you have a table of customers with a 1000 customers, you are storing 1000 records.  Each record has the same fields, but different data in those fields.

1. Relationships

    are the connections between tables. The connections are logical as well as physical. The logical connection tells us that the data in one table is logically related to the data in another table.  For example, a customer is related to an order. And further, and order is related to a product sku (stock keeping unit). One customer can have many orders.  One order can have many products.
    
    The physical connection is the connection between the tables provided by the database software.  This is done through the use of keys and constraints. Keys are pieces of information which need to match between a row in one table (aka the referring table) and another table (aka the referenced table).  
    
    Constraints are rules that the database enforces to ensure that the data is consistent, at the time any data is inserted, updated or deleted. For example, a constraint might be that a customer cannot be deleted if they have any orders. Or that an order cannot be created without defining a customer.

1. Keys

    Keys are used to relate tables to each other.  The primary key is a unique identifier for each row in a table.  The foreign key is a field in one table that is equal to the primary key in another table.  That equality defines the relationship between the rows of the two tables.

1.  SQL (Structured Query Language)

    SQL is the language used to interact with a relational database.  It is used to create, read, update, and delete data in the database.  It is also used to create and modify the structure of the database.  SQL is a standard language that is used by most relational databases.  However, each database has its own dialect of SQL.  So, while the basic commands are the same, the details of the commands may be different from one database to another.

    Important Note: these concepts may not be completely clear at this point.  They will become clearer as we work through the the rest of the content in this module.

### Database Management Systems (DBMS) Vendors

There are many vendors that provide database management systems.  Some of the most popular are:

<img src="assets/dbms_vendors.png" alt="DBMS Vendors">

The ones marked "Open" are open source databases and free to use. The others are commercial databases and may require a license to use. Some of the open source databases have commercial versions as well offered by large companies like Oracle, IBM and EnterpriseDB.

## Comparing MongoDB with PostgreSQL

Both MongoDB and PostgresSQL are popular open source and free to use databases.  They are both used in many applications and have their own strengths and weaknesses.  Here are some of the differences between the two:

| MongoDB | PostgreSQL |
|---|---|
| MongoDB is a NoSQL database | PostgreSQL is a relational database (SQL) |
| It is a document-oriented database, data is arranged into "collections" of "documents". | It is a relational database, data is arranged into "tables" of "rows" |
| It is schema-less, in that the documents in a collection do not need to have the same structure. | It is schema-based, in that the tables in a database have a defined structure and all data must comply with the schema |
| It is designed to store and manage large volumes of data that is not easily organized into tables. | It is designed to store and manage large volumes of data that is easily organized into tables. |
| It is designed to work with unstructured data | It is designed to work with structured data |

MongoDB Unit of Storage is a Document:

<img src="./assets/mongo_document.png" alt="mongo document" style="border: 1px solid gray;" >

Postgres Unit of Storage is a Table:

<img src="./assets/postgres_table.png" alt="postgres table"  style="border: 1px solid gray;" >


---
---