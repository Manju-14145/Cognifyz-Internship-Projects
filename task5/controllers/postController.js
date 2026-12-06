const postModel = require("../models/postModel");

// ===============================
// Create New Post
// ===============================
exports.createPost = (req, res) => {

    const { title, description } = req.body;

    if (!title || !description) {
        return res.status(400).json({
            success: false,
            message: "Please fill all fields"
        });
    }

    postModel.createPost(title, description, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to create post",
                error: err
            });
        }

        res.json({
            success: true,
            message: "Post Created Successfully"
        });

    });

};

// ===============================
// Get All Posts
// ===============================
exports.getAllPosts = (req,res)=>{

    postModel.getAllPosts((err,result)=>{

        if(err){

            console.log("POST FETCH ERROR:",err);

            return res.status(500).json({
                success:false,
                message:err.message
            });

        }


        res.json(result);

    });

};

// ===============================
// Delete Post
// ===============================
exports.deletePost = (req, res) => {

    const id = req.params.id;

    postModel.deletePost(id, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Delete Failed"
            });
        }

        res.json({
            success: true,
            message: "Post Deleted Successfully"
        });

    });

};