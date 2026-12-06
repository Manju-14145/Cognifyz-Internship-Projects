const db = require("../database");

// ===============================
// Register User
// ===============================
exports.registerUser = (name, email, password, callback) => {

    const sql = `
        INSERT INTO users (name, email, password)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [name, email, password], callback);

};

// ===============================
// Login User
// ===============================
exports.loginUser = (email, password, callback) => {

    const sql = `
        SELECT *
        FROM users
        WHERE email = ? AND password = ?
    `;

    db.query(sql, [email, password], callback);

};

// ===============================
// Get All Users
// ===============================
exports.getAllUsers = (callback) => {

    const sql = `
        SELECT id, name, email
        FROM users
        ORDER BY id DESC
    `;

    db.query(sql, callback);

};