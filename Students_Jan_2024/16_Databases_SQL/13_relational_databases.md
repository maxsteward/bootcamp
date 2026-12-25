[Back to Goals](./00_goals.md)

Now that we have gotten a good understanding of SQL, let's take a look at the Concepts of Relational Databases.

## Concepts of Relational Databases

Tables:  to recap, a table is a collection of related data held in a structured format within a database.  It consists of columns and rows.  Each column represents a different field, and each row represents a different record.

<img src="assets/sql_parts_of_a_table.PNG" alt="" style="width: 80%; border: 1px solid gray;">

### Entities

A relational database is comprised of entities.  An entity is a thing or object in the real world that is distinguishable from other objects. For example, in a school database, students, teachers, classes, and courses offered can be considered as entities.  

In a business description, entities are the nouns.  In the context of a database, an entity is a table.

### Attributes

All these entities have some attributes or properties that give them their identity. For example, a student entity may have attributes such as student_id, first_name, last_name, date_of_birth, address, phone_number, etc.

In the context of a database, an attribute is a column in a table.

### Data Types

When deciding on what kind of database we wish to create and use, we need to consider the data types for each of the attributes. For example, a column might be defined as a string, a number, a date, etc.  As such all the data in the column must be of the same type.

### Relationships

After the entities and attributes have been identified, we need to define the relationships between the entities.  The relationships are the connections between tables. Initially the connections are logical. 

For example, a STUDENT entity is related to a COURSE entity.  A COURSE entity is related to a TEACHER entity. However, a course entity is not related to an ADDRESS entity. It may not be related to a PHONE_NUMBER entity.  The logical connection tells us that the data in one table is logically related to the data in another table.

Such relations are displayed using various notations in an Entity Relationship Diagram (ERD).  The ERD is a visual representation of the relationships between entities.  It is a tool used to design and understand the relationships between entities in a database.

The following is a simple annotation for a relationship between two entities:

<img src="assets/entity_relationship.PNG" alt="entity relationship notation" style="width: 50%; border: 1px solid gray;">

### Cardinality

The cardinality of a relationship is the number of instances of entity B that can be associated with entity A.  For example, a STUDENT entity can be enrolled in many COURSE entities.  A COURSE can have many STUDENTS. Hence, this is a many-to-many relationship.  

Whereas, a STUDENT can have only one ADDRESS.  An ADDRESS can have many STUDENTS.  This is a one-to-many relationship.

As another example using a healthcare business, an ERD may be drawn as follows:

<img src="assets/erd_example.jpg" alt="" style="width: 80%; border: 1px solid gray;">

Note that in this ERD, a ROOM may be occupied with many PATIENTS but a PATIENT may only occupy a single room. This is displayed with a crows foot diagram. In plain English, we may say that zero or 1 room is occupied by zero or many PATIENTs.

## Keys

Keys are pieces of information which need to match between a row in one table (aka the referring table) and another table (aka the referenced table).  Keys are used to establish and identify relationships between tables.  They are used to ensure that the data is consistent, and that the data is unique.

There are several types of keys:

1. Primary Key
1. Foreign Key
1. Unique Key
1. Composite Key
1. Super Key
1. Candidate Key

Here we shall only discuss the first 2 types of keys.

### Primary Key

The primary key is a unique identifier for each row in a table.  It is a column or a combination of set of columns that uniquely identifies each row in the table.  Primary keys must follow the following rules:

1. The primary key MUST contain unique values.  
1. A primary key column cannot have NULL values.  
1. A table can have only one primary key.

To provide a good example, consider that you are calling your bank to ask about your account.  The bank representative asks you for several pieces of inforamation.  They  may ask you for your 

1. Social Security number, and/or
1. Account number, and/or
1. Full name, and/or
1. Full address, and/or
1. Debit card number

The reason why they are asking for all these pieces of information is to ensure that they are looking at the correct account that belongs to you. 

The combination of these pieces of information are 100% going to be unique to you. Together they act as your Primary Key identifier.

Other examples of primary keys are:

1. Social Security Number for a person
1. Email address for a user
1. ISBN for a book
1. VIN for a car

### Foreign Key

A foreign key is a field in one table that is equal to the primary key in another table.  That equality defines the relationship between the rows of the two tables.  

The foreign key is a column in a table that is a primary key in another table.  It is used to link two tables together.

Let's look at an example to understand this relationship.  Consider the following two tables:

```sql
CREATE TABLE departments (
  department_id NUMBER PRIMARY KEY,
  department_name VARCHAR2(50) NOT NULL
);

CREATE TABLE employees (
  employee_id NUMBER PRIMARY KEY,
  first_name VARCHAR2(50) NOT NULL,
  last_name VARCHAR2(50) NOT NULL,
  email VARCHAR2(50) NOT NULL,
  phone_number VARCHAR2(50),
  hire_date DATE NOT NULL,
  job_id VARCHAR2(50) NOT NULL,
  salary NUMBER NOT NULL,
  commission_pct NUMBER,
  manager_id NUMBER,
  department_id NUMBER,
  FOREIGN KEY (department_id) REFERENCES departments(department_id)
);
```

Or in a more visual format:

<img src="assets/employee_departments_rel.png" alt="employees departments relationship" style="width: 80%; border: 1px solid gray;" >

In the above example, the `department_id` column in the `departments` table is the primary key. 

Further, the `department_id` column in the `employees` table is a foreign key.  It is used to link the `employees` table to the `departments` table.

When we create an employee record, we must ensure that the `department_id` in the `employees` table is a valid `department_id` in the `departments` table.  If it is not, the database should throw an error, and not allow the record to be created.

### Constraints

Constraints are rules that the database enforces to ensure that the data is consistent, at the time any data is inserted, updated or deleted. For example, a constraint might be that a customer cannot be deleted if they have any orders. Or that an order cannot be created without defining a customer.

The following are some of the constraints that can be applied to a table:

1. NOT NULL  -- this constraint ensures that a column cannot have a NULL value
1. UNIQUE -- this constraint ensures that all values in a column are unique for that table at all times
1. PRIMARY KEY -- this constraint is a combination of NOT NULL and UNIQUE.  It ensures that a column cannot have a NULL value and that all values in a column are unique for that table at all times
1. FOREIGN KEY -- this constraint ensures that the values in a column are valid primary key values in another table
1. CHECK -- this constraint ensures that all values in a column satisfy a specific condition; conditions are identical to conditions we have seen in the WHERE clause of a SELECT statement
1. DEFAULT -- this constraint provides a default value for a column when none is specified in the INSERT statement.

Providing constraints ensures that the data in the database is consistent and accurate. It prevents creation of duplicates where they are not allowed. 

These may also prevent the creation of records that are orphans, e.g. having a record in a child table without a corresponding record in the parent table.


<!-- 1. Indexes
1. Constraints
1. Views
1. Sequences
1. Triggers
1. Stored Procedures
1. Functions
1. Transactions
1. ACID Properties
1. Normalization
1. Denormalization
1. Database Design
1. Entity Relationship Diagrams (ERDs)
1. SQL Injection
1. Comparing with NoSQL
1. NewSQL - what is it?
1. Database Administration -->

---
---