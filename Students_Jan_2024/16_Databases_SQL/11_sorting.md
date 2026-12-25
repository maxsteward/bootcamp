[Back to Goals](./00_goals.md)

## Sorting Data

Sorting data is a common operation used to sort the result set in ascending or descending order.  The `ORDER BY` clause is used to sort the result set in SQL.

### Syntax

The basic syntax of the `ORDER BY` clause is as follows:

```sql
SELECT column1, column2, ...
FROM table_name
ORDER BY column1, column2, ... ASC|DESC;  -- ASC is the default
```

The `ORDER BY` clause is used to sort the result set.  The columns listed in the `ORDER BY` clause are the columns by which the result set is sorted.  The `ASC` keyword is used to sort the result set in ascending order.  The `DESC` keyword is used to sort the result set in descending order. ASC is the default.

If you sort by multiple columns, the result set is first sorted by the first column, then the rows that have the same first column we sort by the second column. This process continues for all the columns listed in the `ORDER BY` clause. This is how it works in other tools like Microsoft Excel or Google Sheets as well.

### Examples

Here are some examples of using the `ORDER BY` clause:

**Problem 1** : list all employee records in ascending order of their last names.

```sql
SELECT *
FROM hr.employees
ORDER BY last_name;
```

**Problem 2** : list all employee records in descending order of their last names and their first names. In your results, check how the results are sorted by first name only if the last name is the same (e.g. 'Colton Fay', 'Patty Fay' and 'Shelly Fay' should be sorted by first name).

```sql
SELECT * 
FROM hr.employees
ORDER BY last_name DESC, first_name;
```

**Problem 3** : list all employee records in ascending order of their `job_id` and descending order of their `salary`.  Please try this on your own.


**Problem 4** : list all department_id's and number of employees working for that department, in descending order of how many employees work in it.

```sql
SELECT department_id, COUNT(*)
FROM hr.employees
GROUP BY department_id
ORDER BY COUNT(*) DESC;
```


---
---