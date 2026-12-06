const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;


app.set("view engine","ejs");

app.use(express.static(path.join(__dirname,"public")));

app.use(express.urlencoded({extended:true}));

app.use(express.json());


// Temporary storage

let users = [];

let posts = [];

let loggedUser = null;



// HOME PAGE

app.get("/",(req,res)=>{

    res.render("home");

});




// REGISTER PAGE

app.get("/register",(req,res)=>{

    res.render("register");

});




// REGISTER USER

app.post("/register",(req,res)=>{


    users.push(req.body);


    res.redirect("/login");


});




// LOGIN PAGE

app.get("/login",(req,res)=>{


    res.render("login");


});





// LOGIN CHECK

app.post("/login",(req,res)=>{


    let user = users.find(
        u=>u.email==req.body.email 
        &&
        u.password==req.body.password
    );


    if(user){

        loggedUser=user;

        res.redirect("/dashboard");

    }

    else{

        res.send("Invalid Login Details");

    }


});





// DASHBOARD

app.get("/dashboard",(req,res)=>{


if(loggedUser){

res.render("dashboard",
{
user:loggedUser
});

}

else{

res.redirect("/login");

}


});





// USERS PAGE

app.get("/users",(req,res)=>{


res.render("users",
{
users:users
});


});

// DELETE USER

app.get("/deleteUser/:id",(req,res)=>{

    let id = req.params.id;

    users.splice(id,1);

    res.redirect("/users");

});



// POSTS PAGE

app.get("/posts",(req,res)=>{


res.render("posts",
{
posts:posts
});


});





// CREATE POST PAGE

app.get("/createPost",(req,res)=>{


res.render("createPost");


});






// ADD POST


app.post("/createPost",(req,res)=>{


posts.push(req.body);


res.redirect("/posts");


});







// DELETE POST


app.get("/deletePost/:id",(req,res)=>{


posts.splice(req.params.id,1);


res.redirect("/posts");


});

// EDIT POST PAGE

app.get("/editPost/:id",(req,res)=>{

    let post = posts[req.params.id];

    res.render("editPost",
    {
        post:post,
        id:req.params.id
    });

});


// UPDATE POST

app.post("/updatePost/:id",(req,res)=>{


posts[req.params.id] = req.body;


res.redirect("/posts");


});

// LOGOUT


app.get("/logout",(req,res)=>{


loggedUser=null;


res.redirect("/");


});





app.listen(PORT,()=>{

console.log(
`Server running at http://localhost:${PORT}`
);

});