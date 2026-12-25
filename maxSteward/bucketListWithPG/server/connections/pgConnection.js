const { Client } = require("pg");

//Destructure our credentials for postgres
const { HOSTNAME, DATABASE, DBPORT, USERNAME, PASS } = process.env;

//Build our connection object
const connObj = {
  host: HOSTNAME,
  database: DATABASE,
  port: DBPORT,
  user: USERNAME,
  password: PASS,
};

const pgClient = new Client(connObj);

//Connect to DB
pgClient
  .connect()
  .then(() => console.log(`Connected to DB: ${DATABASE}`))
  .catch((err) => console.log(`Trouble connectiongs to Database`, err));

//Export to use in server.js
module.exports = pgClient;
