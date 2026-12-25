[Back to Goals](./00_goals.md)

## Subqueries

A subquery is a query within another query. It is also known as "nested query".  It is used to return data from the inner query that will be used in the outer query as a condition.  Subqueries can be used with the `SELECT`, `INSERT`, `UPDATE`, and `DELETE` statements.

### Syntax

The basic syntax of a subquery is as follows:

```sql
SELECT column1, column2, ...
FROM table_name
WHERE column1 = (SELECT column1 FROM table_name WHERE condition);
```

### Examples

Here are some examples of using subqueries:

**Problem 1** : list the employees who have a salary greater than the average salary of all employees.

```sql
SELECT first_name, last_name, salary
FROM hr.employees
WHERE salary > (SELECT AVG(salary) FROM hr.employees);
``` 

Please note here that the inner query is executed first, and then the outer query is executed.  The inner query returns the average salary of all employees, and the outer query returns the employees who have a salary greater than the average salary of all employees.

Hence, here the inner query MUST return a single value, else we would get an error. This is because the outer query is expecting a single value to compare with the `salary` column.

### Execution Path and Order

The diagram below demonstrates the execution order of the above query:

<img src="./assets/subquery.PNG" alt="subquery pattern" style="border: 1px solid gray; width: 50vw;">


**Problem 2**: List all the employees who work for "Administration" department.

```sql
SELECT first_name, last_name, department_id
FROM hr.employees
WHERE department_id = (
  SELECT department_id 
  FROM hr.departments 
  WHERE department_name = 'Administration'
);
```

What is happening here?  The inner query returns a department_id to the outer query that matches with the "Administration" department.  The outer query then returns the employees who work for that department_id, i.e. the "Administration" department.

The inner query is executed first and then the outer query is executed.  The inner query returns the department_id of the "Administration" department, and the outer query returns the employees who work for that department.

**Homework** : Please try this on your own on the `acc` database and notice how the result sets respond to these query changes.

Find all the departments which are located in the the United Kingdom.

Hints: You will need to use the `locations` table and the `countries` table to solve this problem. Hence there is going to be a subquery within a subquery. That is you will have a three layer cake of queries.  

The innermost query will be the one that returns the `country_id` of the United Kingdom. The next query will return the `location_id` of the United Kingdom. The outermost query will return the `department_id` of all the departments located in the United Kingdom.




