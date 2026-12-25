[Back to Goals](./00_goals.md)

## SQL Counting

Counting is a common operation used to count the number of rows in a table.  The `COUNT` function is used to count the number of rows in a table.

### Syntax

The basic syntax of the `COUNT` function is as follows:

```sql
SELECT COUNT(*)
FROM table_name;
```

The above query tells us how many rows are in the table.  If we want to count the number of rows in a specific column, we can use the following syntax:

```sql
SELECT COUNT(column_name)
FROM table_name;
```

Counting a column will count the number of non-null values in the column.

### Examples

Here are some examples of using the `COUNT` function:

Problem 1 : count the number of employees in the `hr.employees` table.

```sql
SELECT COUNT(*)
FROM hr.employees;
```

Problem 2 : count the number of employees in the `hr.employees` table who have a `job_id` of `SA_REP`.

```sql
SELECT COUNT(job_id)
FROM hr.employees
WHERE job_id = 'SA_REP';
```

Problem 3 : count the number of employees in the `hr.employees` table who have a `job_id` of `SA_REP` and a `salary` greater than 10000.

```sql
SELECT COUNT(*)
FROM hr.employees
WHERE job_id = 'SA_REP' AND salary > 10000;
```

Please try these in your `acc` database and notice how the result sets respond to these query changes.

---
---