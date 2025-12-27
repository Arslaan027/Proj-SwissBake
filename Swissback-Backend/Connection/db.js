const sql = require("mysql2");

const db = sql.createConnection({
  host: process.env.HOST,
  user: process.env.USER,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
});

db.connect((err) => {
  if (!err) {
    console.log("Swiss DB Connected Successfully");
  } else {
    console.log("Error in Connection", err.message);
  }
});

module.exports = db;
