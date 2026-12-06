const db = require("../database");


// Create Post
exports.createPost = (title, description, callback) => {

    const sql = 
    "INSERT INTO posts (title, description) VALUES (?, ?)";

    db.query(sql, [title, description], callback);

};


// Get All Posts
exports.getAllPosts = (callback) => {

    const sql = 
    "SELECT id, title, description, created_at FROM posts ORDER BY id DESC";

    db.query(sql, callback);

};


// Delete Post
exports.deletePost = (id, callback) => {

    const sql =
    "DELETE FROM posts WHERE id=?";

    db.query(sql, [id], callback);

};