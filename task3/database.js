const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Manjula@123",      // Enter your MySQL password if you have one
    database: "task3_db"
});

connection.connect((err) => {
    if (err) {
        console.log("Database Connection Failed!");
        console.log(err);
    } else {
        console.log("Database Connected Successfully!");
    }
});

module.exports = connection;