

-- Create a user (within table)
INSERT INTO jan_2024.users (fname,lname)
VALUES ('Optimus', 'Prime');

UPDATE jan_2024.users
SET fname = 'Maximus'
WHERE user_id = 8;

SELECT * FROM jan_2024.users
ORDER BY user_id asc;

-- CREATE a bucketlist item
INSERT INTO jan_2024.items (description, user_id)
VALUES ('Survive this bootcamp', 8);
INSERT INTO jan_2024.items (description, user_id)
VALUES ('Get new job', 8);
INSERT INTO jan_2024.items (description, user_id)
VALUES ('Survive this bootcamp', 8);

-- READ all items in MY items table
SELECT * FROM jan_2024.items
WHERE user_id = 8;

-- UPDATE
UPDATE jan_2024.items
SET is_complete = NOT is_complete
WHERE user_id = 8 AND item_id = 1;

-- DELETE
DELETE FROM bucket_list_items
WHERE item_id = 1;
