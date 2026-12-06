const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

// Temporary server-side storage
let users = [];

// Registration Page
app.get("/", (req, res) => {
    res.render("index");
});

// Registration Form
app.post("/submit", (req, res) => {

    const {
        fullname,
        email,
        phone,
        dob,
        gender,
        address,
        password,
        confirmPassword
    } = req.body;

    // Required fields validation
    if (
        !fullname ||
        !email ||
        !phone ||
        !dob ||
        !gender ||
        !address ||
        !password ||
        !confirmPassword
    ) {
        return res.send("All fields are required.");
    }

    // Full Name validation
    const namePattern = /^[A-Za-z ]{3,}$/;

    if (!namePattern.test(fullname)) {
        return res.send("Name should contain only letters and spaces.");
    }

    // Email validation (.com only)
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/;

    if (!emailPattern.test(email)) {
        return res.send("Email must be in .com format.");
    }

    // Duplicate Email
    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        return res.render("invalidLogin", {
            title: "Registration Failed",
            message: "Email already registered."
        });
    }

    // Phone Validation
    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {
        return res.send("Phone number must contain exactly 10 digits.");
    }

    // Password Validation
    const passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordPattern.test(password)) {
        return res.send(
            "Password must contain uppercase, lowercase, number, special character and minimum 8 characters."
        );
    }

    // Confirm Password
    if (password !== confirmPassword) {
        return res.send("Passwords do not match.");
    }

    // Store user temporarily
    users.push({
        fullname,
        email,
        phone,
        dob,
        gender,
        address,
        password
    });

    console.log(users);

    res.render("registrationSuccess", {
        name: fullname
    });

});

// Login Page
app.get("/login", (req, res) => {
    res.render("login");
});

// Login Validation
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (user) {

        res.render("loginSuccess", {
            name: user.fullname
        });

    } else {

        res.render("invalidLogin", {
            title: "Login Failed",
            message: "Invalid Email or Password."
        });

    }

});

// Logout
app.get("/logout", (req, res) => {
    res.redirect("/");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
 })