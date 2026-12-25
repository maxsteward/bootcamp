

--My first query
SELECT * FROM countries;

SELECT country_name, region_id FROM countries;
SELECT region_id, country_name FROM countries;

--Arithemetic

SELECT * FROM sales;

SELECT amount + 3 FROM sales;

SELECT amount - 3 FROM sales;

SELECT amount / 10 FROM sales;

SELECT amount * 3 FROM sales;

--Logical
SELECT * FROM employees WHERE NOT (job_id IS NULL);

SELECT * FROM jobs WHERE job_title='Programmer' AND job_id='IT_PROG';
SELECT * FROM jobs WHERE job_title='Sales Manager' OR job_title='President';

SELECT 'Hello' || 'World' AS new_string;

SELECT first_name || ' ' || last_name AS "Full Name" FROM employees;

--Comparison
SELECT first_name, salary FROM employees WHERE salary = 8000;

SELECT * FROM jobs WHERE max_salary < 10000;

SELECT * FROM jobs WHERE min_salary > 15000;

SELECT * FROM employees WHERE last_name IN ('Smyth', 'Fay');

SELECT * FROM employees WHERE first_name LIKE '%D%';

SELECT * FROM employees WHERE last_name LIKE 'F%';

SELECT CITY FROM locations WHERE state_province NOT IN ('Washington', 'California');

SELECT country_name, region_id FROM countries WHERE region_id < 3;
SELECT country_name, region_id FROM countries WHERE region_id = 3 OR region_id = 5;

--Distinct

SELECT DISTINCT department_id FROM employees;

SELECT DISTINCT department_id, manager_id FROM employees;

--Filtering
SELECT employee_id, last_name, salary, commission_pct
FROM employees WHERE commission_pct IS NOT NULL;

SELECT employee_id, last_name, salary
FROM employees
WHERE commission_pct IS NOT NULL
OR (salary > 10000 AND hire_date > '31-Dec-98');

SELECT * FROM employees;

--Challenge
SELECT first_name, last_name FROM employees WHERE department_id = 80
SELECT first_name, last_name FROM employees WHERE salary > 8000;
SELECT first_name, last_name FROM employees WHERE last_name LIKE 'K%'


--Counting Rows
SELECT COUNT(*) FROM employees;

SELECT * FROM employees;

SELECT COUNT(DISTINCT manager_id) FROM employees;

SELECT COUNT(*) FROM employees WHERE manager_id IS NOT NULL;


--Nulls
SELECT
    first_name,
    last_name,
    salary,
    commission_pct
FROM employees LIMIT 10;

--Nulls: Coalesce
SELECT lname,
team_id
FROM players;

SELECT lname,
team_id
FROM players
WHERE team_id IS NULL;
-- translation ^^ players who don't have a team

SELECT lname,
    Coalesce(team_id, 5)
FROM players
WHERE team_id IS NULL;
-- translation ^^ for those that had no team, change null to team 5

SELECT first_name, last_name, salary, commission_pct
FROM employees
WHERE commission_pct IS NULL;

SELECT first_name, last_name, salary,
    Coalesce(commission_pct * 0.10)
FROM employees



SELECT null;

SELECT (first_name || ' ' || last_name), salary + salary*commission_pct, 0 FROM employees;

SELECT first_name, upper(last_name) FROM employees;

SELECT employee_id, department_id FROM employees;


SELECT department_id, MAX(salary)
FROM employees
GROUP BY department_id
ORDER BY department_id;

SELECT last_name, first_name, city, job_id, salary
FROM employees
ORDER BY city ASC, first_name DESC;

SELECT
    first_name, job_id,
    CASE job_id 
            WHEN 'AD_PRES' THEN 'President'
            WHEN 'AD_VP' THEN 'Vice President'
            WHEN 'MK_REP' THEN 'Marketing Rep'
            WHEN 'IT_PROG' THEN 'Computer Programmer'
        ELSE 'Other'
    END AS "Title"
FROM employees;
-- Case is similar to how I needed to create a column for "if title is SMB, then dept is Sales"
-- Except in this scenario, it's "if job_id is <x> then Title is <y>"

-- returns only the catchers
SELECT fname, lname, position
FROM players
WHERE position = 'Catcher'


-- returns only the heavier players
SELECT fname, lname, weight, height
FROM players
WHERE weight >= 220

SELECT CURRENT_DATE + 7*30 as "Date ~ 7 Months Later";
-- OR, the below alternative which is more accurate. Use it instead!
SELECT CURRENT_DATE + INTERVAL '7' MONTH as "Date 7 Months Later"

SELECT *
FROM employees
WHERE department_id = 110;

SELECT *
FROM employees
WHERE last_name = 'King';

-- hired in June of any year OR worked for 20+ yrs, order ASC

SELECT first_name || ' ' || last_name "Full Name",
    2024 - extract(year from hire_date) as "Years Worked",
    to_char(hire_date, 'dd-month-yyyy')
FROM employees
WHERE 2024 - extract(year from hire_date) >= 20
AND extract(month from hire_date) = 6
AND employee_id != 100;



-- example of subqueries, aka nested queries:
-- 1.) Find the employees that make greater than the average salary in the company.
-- 2.) Find the employees that make greater than the average salary within their departments.
-- Start by finding the avg salary of employees

(SELECT AVG(salary) FROM employees);

-- Then nest it within the actual full query, aka the "greater than" portion of the question:

SELECT emp_id, first_name, last_name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

-- INSERT DATA (Create department ID 130 named information governance, ex: re-org!)
INSERT INTO departments(
    department_id, 
    department_name, 
    manager_id, 
    location_id
    )
VALUES(130, 'Information Governance', 103, 1400);

-- Find employees within the IT dept. Note the use of "IN" instead of an equals sign:
SELECT first_name, last_name
FROM employees
WHERE department_id IN (
    SELECT department_id
    FROM departments
    WHERE lower(department_name) like '%information%');



-- how many in each department
-- -- note that we have to use 'group by' 
SELECT department_id, count(*)
FROM employees
GROUP BY department_id;

-- list departments that have 3 or more:
-- -- HAVING adds the filter after you've done grouping
SELECT department_id, count(*)
FROM employees
GROUP BY department_id
HAVING count(*) > 2;


INSERT INTO jan_2024.items (user_id, description) 
VALUES (2, 'example') RETURNING *