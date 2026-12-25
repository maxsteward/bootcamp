[Back to Goals](./00_goals.md)

# SQL Data Types

## Introduction

In SQL, a data type is an attribute that specifies the type of data that the field can hold. SQL data types can be broadly divided into the following categories:

### Exercise

Please open the `acc` database in your PostgreSQL client and open the `hr` schema. Next open the `employees` table and look at the data types of the columns. What do you see? This shows you the table structure of the `employees` table. Note what you could see within the table structure. This will help understand the data types discussed below.

### Numeric Data Types: 

These data types are used to store numeric values. Examples include `INTEGER`, `DECIMAL`, `FLOAT`, and `REAL`.

- `INTEGER` : used to store integers (whole numbers) such as 1, 2, 3, etc. Range is -2,147,483,648 to 2,147,483,647.
- `NUMERIC` : used to store numbers with a fixed number of decimal places. For example, `NUMERIC(5, 2)` can store numbers with 5 digits, 2 of which are after the decimal point. Here 5 is the "precision" and 2 is the "scale".
- `SERIAL` : used to store auto-incrementing integers. It is often used as a primary key. Range is 1 to 2,147,483,647. If you need larger numbers consider using `BIGSERIAL` instead.

A more detailed list of numeric data types can be found [here](https://www.postgresql.org/docs/9.5/datatype-numeric.html) and is partly reproduced below:

<img src="assets/numeric_types.png" alt="numeric types">

### Character String Data Types:

These data types are used to store character strings. Examples include `CHAR`, `VARCHAR`, and `TEXT`.

- `CHAR` : used to store fixed-length character strings. For example, `CHAR(10)` can store a string of 10 characters. If the string is less than 10 characters, it is padded with spaces. If the string is more than 10 characters, it is truncated.
- `VARCHAR` : used to store variable-length character strings. For example, `VARCHAR(10)` can store a string of up to 10 characters. If the string is less than 10 characters, it is stored as is. If the string is more than 10 characters, it throws an error.
- `TEXT` : used to store character strings of unlimited length. In PostgreSQL, the `text` data type can store strings of any length. However, the practical limit for the length is about 1 GB, because PostgreSQL can't handle data rows larger than that.

### Date and Time Data Types: 

In SQL databases, date and time data types are used to store date and time values. These types are not numeric types, but they behave like numeric types. For example, each whole number 1.0 represents one day. 0 starts from a point in time called the "epoch", which as been widely accepted as January 1, 1970.

These data types are used to store date and time values. Examples include `DATE`, `TIME`, and `TIMESTAMP`.

- `DATE` : used to store date values without the time and timezone information.

- `TIME` : used to store time values without the date and timezone information.

- `TIMESTAMP` : used to store date and time values without timezone information.

- `INTERVAL` : used to store a period of time. For example, `INTERVAL '1 day'` can store a period of 1 day.

### Binary Data Types: 

These data types are used to store binary data. Examples include `BLOB` or `BINARY`. These may be used to store images, audio, or video files, if they are stored within the database (often that is not the case).

### Miscellaneous Data Types:

There are many other data types that don't fit into the above categories. These data types are used to store miscellaneous data. Examples include `MONEY`, `BINARY`,  `BOOLEAN`, `ENUM`, `GEOMETRIC` and `JSON`.

## Application of Data Types

We learnt about these data types, but where do we use them? We primarily use them when creating tables.

When creating a table, you need to specify the data type for each column. Here is an example of a table creation statement:

```sql
CREATE TABLE employees (
    employee_id SERIAL PRIMARY KEY,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    date_of_birth DATE,
    salary NUMERIC(10, 2)
);
```

As you can see, we have specified the data type for each column. The `employee_id` column is of type `SERIAL`.  This is most like `INTEGER` however, when you create new rows, you don't need to supply values for this field. The database will automatically generate a unique value for this field. We will learn this in greater detail later in the course.

Similarly, the other fields use variable character strings, date, and numeric data types.

---
---