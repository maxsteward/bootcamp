
--CREATE 
INSERT INTO jan_2024.users (fname, lname)
VALUES ('Brittany', 'Sifford');




--READ
SELECT * 
FROM jan_2024.users
ORDER BY user_id ASC;

--DELETE
DELETE FROM jan_2024.users WHERE user_id = 10;

SELECT * FROM jan_2024.items;

--CREATE
INSERT INTO jan_2024.items (user_id, description)
VALUES (1, 'Find bitcoin wallet')
RETURNING *;


--Read 

SELECT * 
FROM jan_2024.items
WHERE user_id = 2;


--Update -- if we did description
UPDATE jan_2024.items 
SET description = 'Train ride through Canada'
WHERE item_id = 6;

--Update
UPDATE jan_2024.items 
SET is_complete = NOT is_complete
WHERE item_id = 11
RETURNING *;


--Delete
DELETE FROM jan_2024.items
WHERE item_id = 11
RETURNING *;



INSERT INTO jan_2024.items (user_id, description)
VALUES (2, 'example') RETURNING *



SELECT * FROM jan_2024.user;
SELECT * FROM jan_2024.items;


    SELECT * 
    FROM jan_2024.items 
    WHERE user_id = 2
    ORDER BY item_id;


--READ
SELECT * 
FROM jan_2024.items
WHERE user_id = 2
ORDER BY item_id;

--CREATE 
INSERT INTO jan_2024.items (user_id, description)
VALUES (2, 'Get a 2nd haircut') RETURNING *;

--UPDATE
UPDATE jan_2024.items 
SET is_complete = NOT is_complete
WHERE item_id = 56
RETURNING *;

--DELETE
DELETE FROM jan_2024.items
WHERE item_id = 17;

