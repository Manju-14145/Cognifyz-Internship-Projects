const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const db = require("./database");

const app = express();

// View Engine
app.set("view engine", "ejs");

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});

// Registration Form
app.get("/register", (req, res) => {
    res.render("register");
});

// Save User
app.post("/register", (req, res) => {

    const { name, email, password } = req.body;

    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

    db.query(sql, [name, email, password], (err, result) => {

        if (err) {
            console.log(err);
            return res.send("Error while registering user.");
        }

        res.render("success", { name });
    });
});

// View All Users
app.get("/users", (req, res) => {

    db.query("SELECT * FROM users", (err, results) => {

        if (err) {
            console.log(err);
            return res.send("Error fetching users.");
        }

        res.render("users", { users: results });
    });

});

// Logout
app.get("/logout", (req, res) => {
    res.redirect("/");
});

// Start Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});