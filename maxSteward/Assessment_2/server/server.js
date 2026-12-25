
// spent 15 hours on this so ended up just doing it my way to get it working.

// basically I had to replace require with import and read the token from the environment

// studied async on stackoverflow until it made sense
// then I spent hours trying to literally center a div (and failed)
// but I got close and it loads every backend functionality
// images, names, and full-names appear in two rows, 5x5 (heroes, villains)
// they all happen to be random alphabeticals


import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
const PORT = 3001;
const API_TOKEN = process.env.APITOKEN;
const BASE_URL = `https://www.superheroapi.com/api.php/${API_TOKEN}`;

app.use(cors());
app.use(express.static("client/dist"));

app.get("/api/heroes", async (req, res) => {
  const ids = req.query.ids;
  // Check if ids query parameter is provided
  if (!ids) {
    return res.status(400).send("Error: 'ids' query parameter is required.");
  }

  // Split the ID string into an array and fetch data for each ID
  const idsArr = ids.split(",");
  try {
    const results = await Promise.all(
      idsArr.map(async (id) => {
        const url = `${BASE_URL}/${id}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Failed to fetch data for ID: ${id}`);
        return response.json();
      })
    );
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send(error.message);
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});