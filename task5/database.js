const mysql = require("mysql2");

// Create MySQL Connection
const db = mysql.createConnection({

    host: "localhost",

    user: "root",

    password: "Manjula@123",

    database: "task5_db"

});

// Connect to MySQL
db.connect((err) => {

    if (err) {

        console.log("❌ Database Connection Failed");
        console.log(err);
        return;

    }

    console.log("✅ MySQL Connected Successfully");

});

module.exports = db;