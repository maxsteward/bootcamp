SELECT employee_id, first_name, last_name, salary
FROM employees
WHERE salary >= (
    SELECT avg(salary) FROM employees
);

SELECT * FROM locations;

SELECT location_id
FROM locations
WHERE country_id = 'UK';


    SELECT * FROM locations;


-- find all depts in UK


SELECT * FROM hr.departments
WHERE location_id IN (
SELECT location_id
FROM locations
WHERE country_id = 'UK' -- 2500 and 2600
);




-- List full names of all employees who work in Seattle, Washington
-- Hints:
-- a. find all the locations for Seattle
-- b. find all the departments in those locations.
-- c. find all the employees in those departments.
-- d. use sub-queries

SELECT first_name || ' ' || last_name
FROM employees
WHERE department_id IN (
    SELECT department_id
    FROM hr.departments
    WHERE location_id IN (
        SELECT location_id FROM hr.locations
        WHERE city = 'Seattle'
    )
)


SELECT p.productid, p.description, s.saledate, s.amount
FROM sales s JOIN products p
ON (p.productid = s.productid);

SELECT e.first_name, e.last_name, d.department_id, l.city
FROM employees e
JOIN departments d ON e.department_id = d.department_id
JOIN locations l ON l.location_id = d.location_id;

SELECT e.first_name, e.last_name, d.department_name
FROM employees e
LEFT JOIN departments d ON e.department_id = d.department_id;
LEFT JOIN locations l ON l.location_id = d.location_id;

list all players and their teams

SELECT * FROM hr.players

SELECT team_id
FROM hr.players

SELECT p.fname, p.lname, t.name
FROM players p
JOIN teams t ON p.team_id = t.id;

SELECT 
    emp.first_name || ' ' || emp.last_name AS "Employee",
    mgr.first_name || ' ' || mgr.last_name AS "Manager"
FROM 
    employees emp
LEFT JOIN 
    employees mgr ON emp.manager_id = mgr.employee_id;

SELECT first_name || ' ' || last_name "Full Name", l.city
FROM employees e
LEFT JOIN hr.departments d on e.department_id = d.department_id
LEFT JOIN hr.locations l on L.location_id = d.location_id;
