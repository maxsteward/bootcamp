[Back to Goals](./00_goals.md)

## Grouping Data

Grouping data is a common operation in SQL.  It is used to group data based on one or more columns.  The `GROUP BY` clause with the `SELECT` statement is used to group data in SQL.

### Syntax

The basic syntax of the `GROUP BY` clause is as follows:

```sql
SELECT column1, column2, ...
FROM table_name
GROUP BY column1, column2, ...;
```

### Examples

Here are some examples of using the `GROUP BY` clause:

Problem 1 : list the number of employees in each department.

```sql
SELECT department_id, COUNT(*)
FROM hr.employees;
```

If you tried the above query, it would return an Error.  Can you guess why? The `GROUP BY` clause is used to group data based on one or more columns.  The `COUNT` function is used to count the number of rows in a table. 

In the above example, there are `n` values of department_id, but only one value of `COUNT(*)`.  This is why the query returns an error.  The `COUNT` function is an aggregate function, and it requires a `GROUP BY` clause to work properly. 

Here's the correct query:

```sql
SELECT department_id, COUNT(*)
FROM hr.employees
GROUP BY department_id;
```

Hence please note that if you are using a group function like `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, etc., then you must use a `GROUP BY` clause over all the non-aggregate columns in the `SELECT` clause. Let's see some examples which will help you understand this better.

Problem 2 : list the number of employees in each department and the average salary in each department.

```sql
SELECT department_id, COUNT(*), AVG(salary)
FROM hr.employees
GROUP BY department_id;
```

### HAVING Clause - Filtering Grouped Data

Here we shall first group the data, calculate the group function value (e.g. COUNT) and then filter the results based on a condition. To do this, we use the `HAVING` clause, as shown below:

Problem 3 : list the number of employees in each department and the average salary in each department, but only for those departments where the average salary is greater than 10000.

```SQL
SELECT department_id, COUNT(*), AVG(salary)
FROM hr.employees
GROUP BY department_id
HAVING AVG(salary) > 10000;
```

Recap: The WHERE clause helps you filter the rows before the grouping is done, while the HAVING clause helps you filter the grouped rows after the grouping is done.

Please try these in your `acc` database.

---
---