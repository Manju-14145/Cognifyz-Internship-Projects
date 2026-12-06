const userModel = require("../models/userModel");

// ===========================
// Register User
// ===========================
exports.registerUser = (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    userModel.registerUser(name, email, password, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Registration Failed",
                error: err
            });
        }

        res.json({
            success: true,
            message: "Registration Successful"
        });
    });
};

// ===========================
// Login User
// ===========================
exports.loginUser = (req, res) => {
    const { email, password } = req.body;

    userModel.loginUser(email, password, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (result.length > 0) {
            res.json({
                success: true,
                message: "Login Successful",
                user: result[0]
            });
        } else {
            res.status(401).json({
                success: false,
                message: "Invalid Email or Password"
            });
        }

    });
};

// ===========================
// Get All Users
// ===========================
exports.getAllUsers = (req, res) => {

    userModel.getAllUsers((err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        res.json(result);

    });

};