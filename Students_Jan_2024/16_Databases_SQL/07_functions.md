[Back to Goals](./00_goals.md)

## Functions in SQL

In SQL, functions are used to perform operations on data.  The following are some of the most common functions used in SQL:

### String Functions

String functions are used to perform operations on strings.  The following are the most common string functions:

| Function | Description |
|----------|-------------|
| CONCAT   | Concatenates two or more strings |
| LENGTH   | Returns the length of a string |
| LOWER    | Converts a string to lowercase |
| UPPER    | Converts a string to uppercase |
| TRIM     | Removes leading and trailing spaces from a string |
| SUBSTR   | Returns a substring from a string |

Here's an example of using string functions in SQL:

```sql
SELECT CONCAT('Good', 'Morning'); -- Output: GoodMorning
SELECT LENGTH('Guten Tag');       -- Output: 9
SELECT LOWER('Buenos Dias');      -- Output: buenos dias
SELECT UPPER('Bonne Nuit');       -- Output: BONNE NUIT
SELECT TRIM('   Hello   ');       -- Output: Hello
SELECT SUBSTR('Hello World', 7);  -- Output: World, as it starts at the 7th character
SELECT SUBSTR('Hello World', 7, 3); -- Output: Wor, as it starts at the 7th character and returns 3 characters
```

Please try these in your `acc` database.

### Numeric Functions

Numeric functions are used to perform operations on numbers.  The following are the most common numeric functions:

| Function | Description |
|----------|-------------|
| ABS      | Returns the absolute value of a number |
| CEIL     | Returns the smallest integer greater than or equal to a number |
| FLOOR    | Returns the largest integer less than or equal to a number |
| ROUND    | Rounds a number to a specified number of decimal places |
| MOD      | Returns the remainder of a division |

Here's an example of using numeric functions in SQL:

```sql
SELECT ABS(-5);        -- Output: 5
SELECT CEIL(5.3);      -- Output: 6
SELECT FLOOR(5.3);     -- Output: 5
SELECT ROUND(5.3);     -- Output: 5
SELECT ROUND(5.32, 1); -- Output: 5.3
SELECT MOD(5, 3);      -- Output: 2
```

Please try these in your `acc` database.

### Date Functions

Date functions are used to perform operations on dates. Date functions are very useful, since they provide a standardized and well tested way to compute date and time answers. For example, if we needed to compute the date 500 days later, we need a well defined DATE function since the number of days in a month and a year are not always the same.

The following are the most common date functions.  Remember that the date and time functions are dependent on the system time of the server.  The following functions are available in Postgres. Other databases may have different functions. Case of the function is not required by Postgres server.

1. **CURRENT_DATE**: Returns the current date.

```sql
SELECT CURRENT_DATE;
```

2. **CURRENT_TIMESTAMP**: Returns the current date and time.

```sql
SELECT CURRENT_TIMESTAMP;
```

3. **NOW()**: Returns the current date and time, similar to `CURRENT_TIMESTAMP`.

```sql
SELECT NOW();
```

4. **EXTRACT(field FROM timestamp)**: Extracts a part of the date/time value. For example, to get the year from a timestamp:

```sql
SELECT EXTRACT(YEAR FROM timestamp '2024-10-19 10:23:54'); -- returns 2024
```

5. **DATE_PART('field', timestamp)**: Similar to `EXTRACT`, it returns a part of the date/time value.

```sql
SELECT DATE_PART('year', timestamp '2020-10-19 10:23:54'); -- returns 2020
```

6. **AGE(timestamp)**: Calculates the interval between the current date and the given timestamp.

```sql
SELECT AGE(timestamp '1957-06-13'); -- returns the interval between the current date and 1957-06-13 which is 63 years 8 mons 6 days
```

7. **DATE_TRUNC('field', timestamp)**: Truncates the timestamp to the specified field.

```sql
SELECT DATE_TRUNC('year', timestamp '2024-10-19 10:23:54'); -- returns 2024-01-01 00:00:00
```

8. **INTERVAL**: Used to represent a span of time.

```sql
SELECT current_timestamp + INTERVAL '1 year 3 months'; -- returns the current date and time plus 1 year and 3 months, which is now 2025-06-04 05:57:53.687961+00
```

9. **TO_CHAR(timestamp, text)**: Converts timestamp to a string as per the specified format.

```sql
SELECT TO_CHAR(NOW(), 'DD Mon YYYY HH:MI:SSPM'); -- returns the current date and time in the format 04 Jun 2024 05:57:53AM
```

---
---




