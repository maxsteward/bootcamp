require("dotenv").config(); // load up the .env file
const express = require("express");
const cors = require("cors");
const app = express(); // create the express app object
const PORT = process.env.PORT || 3000;

// Bring in our DB connection
const pgClient = require("./connections/pgConnection");

// create middleware that allows us to read the body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// root route
app.get("/", function (req, res) {
  res.send("You have reached the BucketList API running on port " + PORT);
});

// READ
app.get("/bucket", function (req, res) {
  let query = `
    SELECT * 
    FROM jan_2024.items 
    WHERE user_id = 2
    ORDER BY item_id;`;
  pgClient
    .query(query)
    .then(function (data) {
      res.json(data.rows);
    })
    .catch(function (err) {
      res.status(400).json(err);
    });
});

// CREATE
app.post("/bucket", function (req, res) {
  if (!req.body.description || typeof req.body.description !== "string") {
    res.status(400).json({
      error: "Need a valid description as a string!!",
    });
  }

  let query = `INSERT INTO jan_2024.items (user_id, description) VALUES (2, '${req.body.description}') RETURNING *`;

  pgClient
    .query(query)
    .then(function (data) {
      res.json(data.rows[0]);
    })
    .catch((err) =>
      res
        .status(400)
        .json({ ok: false, message: "Error: not posted to db ", err })
    );
});

// PUT - update
app.put("/bucket/:id", function (req, res) {
  let newId = parseInt(req.params.id);

  let query = `UPDATE jan_2024.items
    SET is_complete = NOT is_complete
    WHERE item_id = ${newId}
    RETURNING *;
  `;
  pgClient
    .query(query)
    .then(function (updatedDoc) {
      res.json(updatedDoc.rows[0]);
    })
    .catch(function (err) {
      res.status(400).json({
        ok: false,
        message: "Error: Save to DB failed",
        error: err,
      });
    });
});

// DELETE
app.delete("/bucket/:id", (request, response) => {
  const requestedId = request.params.id;

  let query = `DELETE FROM jan_2024.items WHERE item_id = ${requestedId} RETURNING *;`;

  pgClient
    .query(query)
    .then((data) => {
      response.json({
        ok: true,
        message: "Success: document deleted",
        data: data.rows[0],
      });
    })
    .catch(function (err) {
      response.status(400).json({
        ok: false,
        message: "Error: find the doc and delete failed",
        error: err,
      });
    });
});

app.listen(PORT, function () {
  console.log(`Bucketlist API started on port ${PORT}`);
});
