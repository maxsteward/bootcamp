[Back to Goals](./00_goals.md)

## Introduction to SQL

### What is SQL?

SQL stands for Structured Query Language.  It is a language used to interact with a relational database.  It is used to create, read, update, and delete data in the database. It is also used to create and modify the structure of the database.

##### Primary Language for Relational Databases

SQL is a standard language that is used by most relational databases.  However, each database has its own dialect of SQL.  So, while the basic commands are the same, the details of the commands may be different from one database to another. A user interacts with the database by sending SQL commands to the database.  The database processes the commands and returns the results to the user. Most of the time, this is the only way a user can interact with the database. They cannot edit the files that make up the database directly.  Nor can their programs directly access and manipulate the data in the database.

##### SQL Standard

Since many databases were created before there was a standard for SQL, there are many differences between the SQL dialects of different databases.  However, the SQL standard is maintained by the International Organization for Standardization (ISO).  The SQL standard is updated every few years.  The most recent version of the standard is SQL:2016.  The SQL standard is a large and complex document.  It covers many aspects of the language, including the syntax of the commands, the data types, the built-in functions, and the rules for how the database should process the commands.  The SQL standard is not always followed by the database vendors.

However, when writing SQL code, it is best to follow the SQL standard as much as possible.  This will make your code more portable.  That is, it will be easier to move your code from one database to another.  It will also make your code easier to understand for other people who are familiar with the SQL standard.

##### Declarative Language

SQL is an **declarative** type of programming language. That means, you tell the database what to do and it figures out the steps to do it. This is different from an **imperative** language, where you tell the computer exactly what steps to take, like in Python or JavaScript. As such, SQL is a more English like language, and is often easier to read and understand than other programming languages.

### SQL Commands

SQL commands are divided into several different categories.  The most important categories are:

1. **Data Definition Language (DDL)**: These commands are used to create, modify, and delete the structure of the database.  For example, you can use DDL commands to create a new table, add a column to a table, or delete a table.  The most common DDL commands are `CREATE`, `ALTER`, and `DROP`.

1. **Data Manipulation Language (DML)**: These commands are used to create, read, update, and delete data in the database.  For example, you can use DML commands to insert a new row into a table, update the data in a row, or delete a row from a table.  The most common DML commands are `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.

1. **Data Query Language (DQL)**: These commands are used to retrieve data from the database.  The most common DQL command is `SELECT`.

1. **Data Control Language (DCL)**: These commands are used to control the access to the data in the database.  For example, you can use DCL commands to grant or revoke permissions to a user.  The most common DCL commands are `GRANT` and `REVOKE`.

1. **Transaction Control Language (TCL)**: These commands are used to manage the transactions in the database.  The most common TCL commands are `COMMIT`, `ROLLBACK`, and `SAVEPOINT`.

Some other SQL command key words include `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`, `OFFSET`, `JOIN`, `UNION`, `INTERSECT`, and `EXCEPT`.

Together these commands form a very powerful and complete programming language.

### SQL Functions

In addition, SQL has a number of built-in functions that can be used to manipulate the data in the database.  For example, you can use built-in functions to perform calculations, manipulate strings, and format dates.

There are two types of functions in SQL:

1. **Aggregate Functions**: These functions are used to perform calculations on a set of values and return a single value.  For example, you can use aggregate functions to calculate the sum, average, minimum, and maximum of a set of values. Typically these are used in conjunction with the `GROUP BY` clause, which returns a single value from a group of rows.

1. **Scalar Functions**: These functions are used to perform calculations on a single value and return a single value.  For example, you can use scalar functions to convert a string to uppercase, extract the year from a date, and format a number as a currency.

### SQL Client Tools

There are many tools that can be used to interact with a relational database.  Some of the most popular are:

1. **Command Line Interface (CLI)**: This is a text-based interface that allows you to enter SQL commands directly into the database.  The most popular CLI is `psql` for PostgreSQL, `mysql` for MySQL, and `sqlplus` for Oracle. This tool connects to the database using a terminal window, a TCP/IP connection, and a username and password. It also maintains a history of the commands you have entered, and allows you to edit and re-run the commands. It maintains a stateful connection to the database, so you can enter multiple commands without having to reconnect to the database each time.

1. **Graphical User Interface (GUI)**: This is a visual interface that allows you to interact with the database using a mouse and keyboard.  The most popular GUIs are `pgAdmin` for PostgreSQL, `MySQL Workbench` for MySQL, and `SQL Developer` for Oracle.

1. VS Code has a number of extensions that allow you to interact with a database.  Some of the most popular are `PostgreSQL`, `MySQL`, and `SQLite`. We will install and configure the PostgreSQL extension in the next section.

1. **Programming Language Interface (PLI)**: This is a library that allows you to interact with the database from a programming language. We are not going to cover this in this course.

### SQL Syntax

The syntax of SQL commands is an important reference. It shows how to structure the SQL commands. Learning how to read the syntax is an important skill. You will learn how to write SQL commands with practice and experience. Here is a brief overview of the syntax of a SQL command:

<img src="assets/sql_syntax1.png" alt="SQL Syntax 1">

<img src="assets/sql_syntax2.png" alt="SQL Syntax continued">

