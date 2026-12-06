
const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "root",
    database: "shopeasy",
    port: 3307
});

db.connect((err) => {
    if (err) {
        console.log("MYSQL ERROR DETAILS:");
        console.log(err.code);
        console.log(err.message);
    } else {
        console.log("MYSQL CONNECTED SUCCESSFULLY!");
    }
});

module.exports = db;
