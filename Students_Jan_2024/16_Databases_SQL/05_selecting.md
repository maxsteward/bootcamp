[Back to Goals](./00_goals.md)

## SQL - Selecting Data

If you would like to get all the rows from a given table with given data, we may use the following command in SQL:

```sql
SELECT * FROM hr.countries;
```

To run this command, we are going to create a query sheet in VS Code and run this command as follows:

<img src="assets/how_to_run_a_query.gif" alt="how to run a query" style="border: 1px solid gray;" >

In the above animation, we have created a SELECT query and have run it using the commands "right click" on your mouse, and then selecting "Run Query".  The query is

```sql
SELECT * FROM hr.countries;
```

The result of the query is displayed in the "Results" tab at the right of the screen and looks like this:

<img src="assets/select_result.PNG" alt="select query results" width="70%" style="border: 1px solid gray;" >

In our query, note that the "*" refers to all columns in the table. If we want to select only specific columns, we can do so by listing the column names separated by commas.  For example, if we want to select only the `country_id` and `country_name` columns from the `countries` table, we can use the following query:

```sql
SELECT country_id, country_name 
FROM hr.countries;
```

And the keyword "FROM" is used to specify the table from which we want to select the data. In this case, we are selecting data from the "countries" table in the "hr" schema.

### Schema and Table Names

In the above examples, we have used the "hr" schema and the "countries" table. The term "**schema**" has multiple meanings within software development. In relational databases, a "schema" is a collection of database objects, including tables, views, indexes, and synonyms. The schema is used to organize the database objects and to provide security and access control. Think of such a schema as you would think of a file folder on the operating system.

#### SQL Keywords

Please also note that the SQL keywords are not case-sensitive, so you can write the query in uppercase, lowercase, or a mix of both.  However it is customary to write SQL keywords in uppercase to make the query more readable, whereas table and column names are usually written in lowercase.

Please also note that you may break the query into multiple lines without changing the meaning of the query.  For example, the following query is equivalent to the previous one:

```sql
SELECT 
    country_id, 
    country_name
FROM
    hr.countries;
```

Please utilize indenting as shown above to make the query more readable.

#### SQL Comments

You may also add comments to your SQL queries to make them more readable.  For example, the following query has a comment:

```sql
SELECT 
    -- the columns you are interested in
    country_id,
    country_name -- another way to place comments
FROM
    /* 
      This is a multiline comment.
      It is customary to place 
      comments within the body of 
      the SELECT statement, so that 
      it remains a part of it
    */ 
    hr.countries;
```

The comment is added after the "--" and is not executed as part of the query. Please also note the multi-line comments in the above example.

---
---