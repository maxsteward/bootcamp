[Back to Goals](./00_goals.md)

## Filtering Data

Filtering data is a common operation in SQL.  It is used to retrieve only the data that meets a specific condition.  The `WHERE` clause is used to filter data in SQL.  The `WHERE` clause is used to extract only the records that fulfill a specified condition.  The `WHERE` clause is used with the `SELECT` statement.

### Syntax

The basic syntax of the `WHERE` clause is as follows:

```sql
SELECT column1, column2, ...
FROM table_name
WHERE condition;
```

The `WHERE` clause is used to filter records.  The condition is a boolean expression that evaluates to `true` or `false`.  The condition can be a simple condition or a compound condition with multiple conditions.

### Operators for Filtering

The following operators can be used to filter data:

1. Comparison Operators
    - `=` (equal to) 
    - `!=` (not equal to)
    - `<` (less than) 
    - `>` (greater than) 
    - `<=` (less than or equal to) 
    - `>=` (greater than or equal to)
1. Logical Operators
    - `AND` (condition on the left of AND on the right of it must both be true)
    - `OR` (either condition must be true)
    - `NOT` (condition must not be true, similar to `!=` in other languages like JavaScript)

1. Wildcard Operators
    - `LIKE` (where similarity is established using wildcards)
    - `IN` (where a column value or expression is in a list of values)
    - `BETWEEN` (where an expression or column value is between two values)
    - `IS NULL` (where a column value is null)

1. Other Operators
    - `COALESCE` (where a column value is replaced with a default value if it is null)
    - `DISTINCT` (where only unique values are returned. Here the combination of all the columns requested must be unique. Duplicates are omitted from the result set.)


### Examples

Here are some examples of using the `WHERE` clause:

Problem 1 : list all customer records that are from 'New York'.

```sql
SELECT * FROM customers WHERE city = 'New York';
```

Problem 2 : list all customer records that are from 'New York' and have a `credit_limit` greater than 10000.

```sql
SELECT * 
FROM customers 
WHERE city = 'New York' 
  -- notice the AND operator used here
  AND credit_limit > 10000;
```

Problem 3 : list all customer records that are from 'New York' or have a `credit_limit` greater than 10000.

```sql
SELECT *
FROM customers
WHERE city = 'New York'
   -- notice the OR operator used here
   OR credit_limit > 10000;
```

Problem 4 : list all employee records who make more than 50000 and less than 100000.

```sql
SELECT *
FROM employees
WHERE salary > 50000
  AND salary < 100000;
```

This may be written as follows using the `BETWEEN` operator:

```sql
SELECT *
FROM employees
WHERE salary BETWEEN 50000 AND 100000;
```

Note that in this case, all records where the salary is exactly 50000 or 100000 will be included in the result.

Problem 5 : list all employee records where the department is not 'Sales' and the commission_pct is not null.

```sql
SELECT *
FROM employees
WHERE department != 'Sales'
  AND commission_pct IS NOT NULL;
```

Note that you cannot run mathematical operations on `NULL` values.  So, if you want to filter out `NULL` values, you must use the`IS NULL` or the `IS NOT NULL` operator.

If you must conduct mathermatical operations on `NULL` values, you can use the `COALESCE` function to replace `NULL` values with a default value.

Problem 6 : list all employee records where the department is 'Sales' and total compensation including commission is greater than 100000.

```sql
SELECT *
FROM employees
WHERE department = 'Sales'
  /* 
    in the following conditions, if commission_pct is null, it is replaced with 0; hence salary + commission_pct is null you use the salary value
  */
AND COALESCE(salary + commission_pct, salary) > 100000;
```

Problem 7: List all the names of the department id's which have any employees. Hint: you would have to look in the `employees` table to find the department id's as the requirement is to find those department id's which have any employees. If you looked in the `departments` table, you would find all the department id's, irrespective of whether they had any employees or not.

```sql
SELECT DISTINCT department_id
FROM departments;
```

Try running this query in your `acc` database, with and without the DISTINCT keyword and see the difference in the result set.

How does DISTINCT work if you have multiple columns in the result set?  Try this out with the following example, using DISTINCT and omitting it to see the difference in the result set.

```sql
-- without DISTINCT
SELECT department_id, manager_id
FROM departments;

-- with DISTINCT
SELECT DISTINCT department_id, manager_id
FROM departments;
```

Problem 8: List the full names of all the employees of who have a department and a manager assigned.

```sql
SELECT first_name || ' ' || last_name
       -- this is an alias and the result set 
       -- receives a new column called full_name
       -- though the underlying table EMPLOYEE doesn't
       -- have a full_name column
       AS full_name
FROM employees
WHERE department_id IS NOT NULL
  AND manager_id IS NOT NULL;


```

Problem 9: List the full names of all the employees of whose first name starts with the letter 'F'. Then modify the query such that this the case of the first_name is ignored. 

```sql
-- first query
SELECT first_name || ' ' || last_name
       AS full_name
FROM employees
WHERE first_name LIKE 'F%';

-- second query
SELECT first_name || ' ' || last_name
       AS full_name
FROM employees
      -- making both sides of LIKE operator
      -- suppresses the case sensitivity filter
WHERE UPPER(first_name) LIKE 'F%';
```

Problem 10: List full names of all employees who work in department_id's 50, 80, or 90. This shows you the use of the IN operator.

```sql
SELECT first_name || ' ' || last_name
       AS full_name
FROM employees
WHERE department_id IN (50, 80, 90);
```

This query example is the effectively the same as the following query:

```sql
SELECT first_name || ' ' || last_name
       AS "Full Name"    -- the alias should be quoted if there are spaces 
                         -- or has special characters or we need case sensitive
                         -- column names
FROM employees
WHERE 1=1                -- this is always true
                         --
   OR department_id = 50 -- these 3 conditions may be
   OR department_id = 80 -- added to the WHERE clause
   OR department_id = 90 -- using JavaScript in our API code
                         -- if we wish to filter by these values
;
``` 

### LIMIT Keyword

The `LIMIT` keyword is used with a `SELECT` statement to limit the number of rows returned in a result set. This is handy when we just wish to view the first few rows of a result set. For example, when we want to see what the data looks like in a table.  For example,

```sql
SELECT *
FROM employees
LIMIT 5;
```

Please practice filtering using the `WHERE` clause in the next file.



---
---
