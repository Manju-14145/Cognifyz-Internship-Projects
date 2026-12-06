const express = require("express");
const router = express.Router();

const postController = require("../controllers/postController");

// Create Post
router.post("/create", postController.createPost);

// Get All Posts
router.get("/", postController.getAllPosts);

// Delete Post
router.delete("/:id", postController.deletePost);

module.exports = router;