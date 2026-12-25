const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// required to read the apiToken
require('dotenv').config({
    path: './.env.testing'
});
const apiToken = process.env.APITOKEN;

const baseURL = `https://superheroapi.com/api/${apiToken}`
app.use(cors());

app.get('/', req => req.res.send(
    `Heroes Backend running on ${PORT}`)
);

app.get('/heroes', (req, res) => {
    // if there are no ids provided
    if (!req.query.ids) {
        res.status(400).send('valid ids are required');
        return;
    }

    // make an array of the ids provided
    let idsArr = req.query.ids.split(',')
    let heroes = [];

    function fetchHero(index) {
        if (index === heroes.length) {
            res.json(heroes);
            return false;
        }

        let heroId = idsArr[index];

        fetch(`${baseURL}/${heroId}`)
            .then(hero => {
                heroes.push(hero);
                fetchHero(index + 1);
            })
            .catch(err => console.log('error getting hero', err));
    }

    fetchHero(0);
});

app.listen(PORT, () => { console.log(`Heroes backend listening on port ${PORT}`) })