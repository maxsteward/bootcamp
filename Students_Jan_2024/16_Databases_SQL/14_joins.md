[Back to Goals](./00_goals.md)

## Joining Tables in SQL

What if the data you required was not available in a single table?  And it was broken into multiple tables?  In such cases, you would need to join the tables to get the required data.  

In SQL, joining tables is a common operation used to combine rows from two or more tables based on a related column between them.  The following are the most common types of joins used in SQL:

Here's the syntax for joining tables in SQL:

```sql
SELECT 
  table1.col1, 
  table2.col2, ...         -- the columns may come from any of the tables listed
FROM table1 JOIN table2    -- this is ANSI standard JOIN syntax
ON table1.col = table2.col -- these are not just any columns, 
                           -- but ones that are related
WHERE condition            -- only if a condition is required
```
;

### Examples

Here are some examples of using the `JOIN` clause:

Problem 1 : list the first name, last name, and department name of all employees.

```sql
SELECT 
  employees.first_name, 
  employees.last_name, 
  departments.department_name
FROM hr.employees
JOIN hr.departments
ON employees.department_id = departments.department_id;
```

Now we may alias the `employees` as `e` and `departments` as `d` to make the query more readable:

```sql
SELECT 
  e.first_name, 
  e.last_name, 
  d.department_name
FROM hr.employees e
JOIN hr.departments d
-- the ON clause defines the logical relationship between EMPLOYEES and DEPARTMENTS
-- in plain English, it says "where the department_id is the common value between the two tables"
ON e.department_id = d.department_id;
```

## Multiple Joins

Just as we joined 2 tables, EMPLOYEES and DEPARTMENTS, we can join more than 2 tables as well.  We cannot join just any table to any other table. We can only join tables that are logically
related to each other.  For example, we can join the EMPLOYEES, DEPARTMENTS, and LOCATIONS tables, as shown below:

```sql
SELECT 
  e.first_name, 
  e.last_name, 
  d.department_name,
  l.city
FROM hr.employees e
JOIN hr.departments d ON e.department_id = d.department_id
JOIN hr.locations l   ON d.location_id = l.location_id;
```

In the above query, we are joining the EMPLOYEES, DEPARTMENTS, and LOCATIONS tables.  The EMPLOYEES and DEPARTMENTS tables are joined on the `department_id` column, and the DEPARTMENTS and LOCATIONS tables are joined on the `location_id` column.

Look at this query carefully and picture in your mind, what is happening. Write it out on VSCode and test it on your `acc` database. Try the first JOIN and see what you get. You may need to comment out the `l.city` in the SELECT clause to see the results. Then try the second JOIN and see what you get.

Let's look at another example that includes 3 joins:
  
  ```sql
  SELECT 
    e.first_name, 
    e.last_name, 
    d.department_name,
    l.city,
    c.country_name
  FROM hr.employees e
  JOIN hr.departments d ON e.department_id = d.department_id
  JOIN hr.locations l   ON d.location_id = l.location_id
  JOIN hr.countries c   ON l.country_id = c.country_id;
  ```

Here, note that to get the `country_name`, we had to join the LOCATIONS table with the COUNTRIES table.  The LOCATIONS and COUNTRIES tables are joined on the `country_id` column. Pictorially this is what the JOIN looks like:

## Types of Joins

There are different types of joins in SQL.  The most common ones are:

1. INNER JOIN
1. OUTER JOINS
    1. LEFT OUTER JOIN
    1. RIGHT OUTER JOIN
    1. FULL OUTER JOIN
1. SELF JOIN
1. CROSS JOIN (also known as Cartesian Join)

### Inner Joins

The `INNER JOIN` keyword selects records that have matching values in both tables.

```sql
SELECT 
  e.first_name, 
  e.last_name, 
  d.department_name
FROM hr.employees e
JOIN hr.departments d
ON e.department_id = d.department_id;
```

### Outer Joins

Outer joins are used to return all the rows from one or both tables, and the matching rows from the other table. Let's look at each type of OUTER join:

#### Left Outer Join

The `LEFT JOIN` keyword returns all records from the left table (table1), and the matched records from the right table (table2). 

In the column used to relate the two tables, the data returned is `NULL` from the right side if there is no match.

For example,

```sql
  SELECT 
    e.first_name, 
    e.last_name, 
    d.department_name
  FROM hr.employees e
  LEFT JOIN hr.departments d
  ON e.department_id = d.department_id;
```
This query would return the following data:

```plaintext
| first_name | last_name |    department_name     |
|------------|-----------|------------------------|
| Deng       | Smyth     | Executive              |
| Patty      | Fay       | Marketing              |
| Kevin      | Mourgos   | Shipping               |
| Neena      | Kochhar   | Executive              |
| Diana      | Lorentz   | Information Technology |
| Shelly     | Fay       | Marketing              |
| Noah       | Taylor    | **null**               |
| JAMES      | Perez     | Information Technology |
| Shelley    | Higgins   | Accounting             |
| Stephen    | Davies    | **null**               |
| Patrick    | Wang      | Information Technology |
```

If we look at the results carefully, we notice that Noah Taylor and Stephen Davies do not have a department.  This is why the `department_name` is `NULL` for them. 

As such the query is returning ALL the records from the left table (EMPLOYEES) and the matching records from the right table (DEPARTMENTS).  If there is no match, then the columns from the right table are `NULL`.

This is the LEFT OUTER JOIN.

In summary the LEFT JOIN or LEFT OUTER JOIN are used when you wish to return all the rows from the left table in the FROM clause of the query.

### Right Outer Join

The `RIGHT JOIN` keyword returns all records from the right table (table2), and the matched records from the left table (table1).

Rest of the behavior is similar to the LEFT JOIN.

### Full Outer Join

The `FULL JOIN` keyword returns all records when there is a match in either left (table1), and, all the records from the right (table2) table records.

It then shows `NULL` where there is no match. You have to look carefully at an example to understand this.

```sql
SELECT 
  e.first_name, 
  e.last_name, 
  d.department_name
FROM hr.employees e
FULL JOIN hr.departments d
ON e.department_id = d.department_id;
```

The abbreviated output of this query is:

```plaintext
 first_name | last_name |    department_name     
------------+-----------+------------------------
 Deng       | Smyth     | Executive
 Diana      | Lorentz   | Information Technology
 Shelly     | Fay       | Marketing
 Noah       | Taylor    | 
 JAMES      | Perez     | Information Technology
 Shelley    | Higgins   | Accounting
 Stephen    | King      | Executive
 Jennifer   | Whalen    | Sales
 Stephen    | Davies    | 
 Patrick    | Wang      | Information Technology
 Eleni      | Zlotkey   | Sales
 Peter      | Vargas    | Shipping
            |           | Transportation
            |           | Human Resources
```

As you may observe above, both Noah Taylor and Stephen Davies do not have a department.  This is why the `department_name` is `NULL` for them. Also, there are departments that do not have any employees, including Transportation and Human Resources. Hence we don't see any employees under the `first_name` and `last_name` columns for these departments.

This is an example of a full outer join.

### Self Join

A self join is a regular join, but the table is joined with itself.  This is useful when you want to compare rows within the same table.  

For example, you may want to compare the salary of an employee with the salary of their manager.  In such cases, you would use a self join, because both the "employee" and the "manager" are employees and therefore recorded in the same EMPLOYEES table.

Here's an example of a self join:

```sql
SELECT 
  e.first_name || ' ' || e.last_name AS employee_name, 
  m.first_name || ' ' || m.last_name AS manager_name,
  e.salary AS employee_salary,
  m.salary AS manager_salary
FROM hr.employees e
JOIN hr.employees m
ON e.manager_id = m.employee_id;
```

Results are:

```plaintext
emp_name      | mgr_name         | emp_sal   | mgr_sal 
--------------+------------------+-----------+----------
Deng Smyth    | Stephen King     | 8400.00   | 22000.00
Patty Fay     | Justin Hartstein | 3800.00   | 6500.00
Neena Kochhar | Stephen King     | 8500.00   | 22000.00
Diana Lorentz | Alexander Hunold | 5500.00   | 6250.00
etc.
``` 


Here you would observe each record lists each employee and their correct manager as defined by this table for this example company.

Also you would observe that the EMPLOYEES table is aliased as `e` and `m` to make the query more readable, and that this table is joined to itself. The two aliases makes it possible to treat one instance of the table as the employee and the other as the manager.

Note: the patterns of OUTER JOINS may be used with SELF JOINS as well.

## Conclusion

Joining is an abstract conceptual operation, though a very useful one. And it is commonly used in industry. As such to improve our understanding of these concepts, we shall be doing a lot of practice with these concepts in the next few days.

Please attempt all the homework provided here.

---
---