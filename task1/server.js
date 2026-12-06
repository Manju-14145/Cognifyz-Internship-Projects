
const express = require("express");
const app = express();

// Set EJS as view engine
app.set("view engine", "ejs");

// Read form data
app.use(express.urlencoded({ extended: true }));

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});

// Handle Form Submission
app.post("/submit", (req, res) => {

    console.log(req.body); // Check received data in terminal

    const fullname = req.body.fullname;
    const email = req.body.email;
    const phone = req.body.phone;

    res.render("result", {
        fullname: fullname,
        email: email,
        phone: phone
    });

});

// Start Server
app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});