[Back to Goals](./00_goals.md)

# SQL Operators

In SQL, operators are used to perform operations on data.  The following are some of the most common operators used in SQL:

## Arithmetic Operators

Arithmetic operators are used to perform mathematical operations on data.  The following are the most common arithmetic operators:

| Operator | Description |
|----------|-------------|
| +        | Addition    |
| -        | Subtraction |
| *        | Multiplication |
| /        | Division    |
| %        | Modulus     |

Here's an example of using arithmetic operators in SQL:

```sql
SELECT 5 + 3; -- Output: 8
SELECT 5 * 3; -- Output: 15
SELECT 5 / 3; -- Output: 1.666667
SELECT 5 % 3; -- Output: 2
```
Please try these in your `acc` database.

## Comparison Operators

Comparison operators are used to compare values in SQL.  The following are the most common comparison operators:

| Operator | Description | Notes |
|----------|-------------|-------|
| =        | Equal to    | do not confuse with the assignment operator in procedural languages; here it represents the equality operator |
| <>       | Not equal to |
| >        | Greater than |
| <        | Less than   |
| >=       | Greater than or equal to |
| <=       | Less than or equal to |

Here's an example of using comparison operators in SQL:

```sql
SELECT * FROM hr.employees WHERE salary > 5000;
```

## Logical Operators

Logical operators are used to combine multiple conditions in SQL.  The following are the most common logical operators:

| Operator | Description |
|----------|-------------|
| AND      | Returns true if both conditions are true |
| OR       | Returns true if at least one condition is true |
| NOT      | Returns true if the condition is false |

Here's an example of using logical operators in SQL:

```sql
SELECT 
  * 
FROM 
  hr.employees 
WHERE 
  salary > 5000 
  AND 
  department_id = 90;
```

## String Concatenation Operator

The string concatenation operator is used to concatenate two or more strings in SQL.  The following are the most common string concatenation operators:

| Operator | Description |
|----------|-------------|
| ||       | Concatenates two or more strings |
| LIKE     | Compares a string to a pattern |
| LOWER    | Converts a string to lowercase |
| UPPER    | Converts a string to uppercase |


Here's an example of using the string concatenation operator in SQL:

```sql
SELECT 
  first_name || ' ' || last_name AS full_name 
FROM 
  hr.employees;
``` 

Here are a few examples of using the LIKE operator to get partial string matches:

Starting with query:

```sql
SELECT 
  *     
FROM
  hr.employees
WHERE
  -- provides all employees with a first name that starts with 'S'
  first_name LIKE 'S%';
```

Ending with query:

```sql
SELECT 
  *
FROM
  hr.employees
WHERE
  -- provides all employees with a last name that ends with 'n'
  last_name LIKE '%n';
```

Containing query:

```sql
SELECT 
  *
FROM
  hr.employees
WHERE
  -- provides all employees with a first name that contains 'a'
  -- anywhere in the first_name
  first_name LIKE '%a%';
```

Case insensitive query:

```sql
SELECT 
  *
FROM
  hr.employees
WHERE
  -- lower casing of the first name before querying with a lowercase '%a%'
  -- ensures that both 'a' and 'A' are accepted in the returned results
  LOWER(first_name) ILIKE '%a%';
```

## Assignment Operators

Assignment operators are used to assign values to variables in the procedural languages used inside the database. We will skip this here and pick it up when we learn about PL/pgSQL, a procedural language for PostgreSQL database.

## Bitwise Operators

Bitwise operators are used to perform bitwise operations on integers in SQL.  We will skip these operators.

## Comparison with Other Languages

The operators in SQL are similar to those in other programming languages, but there are some differences.  For example, the comparison operator "=" is used for equality in SQL, while in many other languages it is used for assignment.  The string concatenation operator "||" is unique to SQL and is not found in other languages.

## Why SQL Operators are Important

Operators are essential in SQL for various reasons:

1. **Data Manipulation:** Operators are used to perform operations on data, such as addition, subtraction, and comparison.

2. **Data Filtering:** Operators are used to filter data based on specific conditions, such as salary greater than 5000 or department_id equal to 90.

3. **Data Transformation:** Operators are used to transform data, such as concatenating strings to create a full name.

4. **Data Aggregation:** Operators are used to aggregate data, such as summing up the total sales or counting the number of employees.

5. **Data Analysis:** Operators are used to analyze data, such as finding the average salary or the maximum sales.

---
---



