// Get Elements

const postForm = document.getElementById("postForm");
const message = document.getElementById("message");


// Check Login User

const user = JSON.parse(localStorage.getItem("user"));


if(!user){

    window.location.href = "login.html";

}


// Show Username

const welcomeText = document.querySelector(".container h1");


if(user && welcomeText){

    welcomeText.innerHTML = 
    "Welcome " + user.name;

}




// ==========================
// Create Post
// ==========================


postForm.addEventListener("submit", function(e){

    e.preventDefault();


    const title = document
    .getElementById("title")
    .value
    .trim();


    const description = document
    .getElementById("description")
    .value
    .trim();



    if(title === "" || description === ""){


        message.style.color = "red";

        message.innerHTML =
        "Please fill all fields";


        return;

    }




    fetch("/api/posts/create",{


        method:"POST",


        headers:{


            "Content-Type":"application/json"


        },


        body:JSON.stringify({


            title:title,

            description:description


        })


    })


    .then(response=>response.json())


    .then(data=>{


        if(data.success){



            message.style.color="green";


            message.innerHTML =
            "Post Created Successfully";



            postForm.reset();



            setTimeout(()=>{


                window.location.href =
                "allPosts.html";


            },1000);



        }


        else{


            message.style.color="red";


            message.innerHTML =
            data.message;


        }



    })


    .catch(error=>{


        console.log(error);


        message.style.color="red";


        message.innerHTML =
        "Post creation failed";


    });



});





// ==========================
// Logout
// ==========================


const logoutBtn =
document.getElementById("logoutBtn");



if(logoutBtn){


    logoutBtn.addEventListener("click",
    function(e){


        e.preventDefault();



        localStorage.removeItem("user");



        window.location.href =
        "index.html";


    });


}