const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");


loginForm.addEventListener("submit", function(e){

    e.preventDefault();


    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;


    if(email === "" || password === ""){

        message.style.color = "red";
        message.innerHTML = "Please enter email and password";

        return;
    }


    fetch("/api/users/login",{


        method:"POST",


        headers:{

            "Content-Type":"application/json"

        },


        body:JSON.stringify({

            email:email,
            password:password

        })


    })

    .then(response=>response.json())


    .then(data=>{


        if(data.success){


            message.style.color="green";

            message.innerHTML="Login Successful";


            // Store user information

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );


            setTimeout(()=>{

                window.location.href="posts.html";

            },1000);



        }

        else{


            message.style.color="red";

            message.innerHTML=data.message;


        }



    })


    .catch(error=>{


        console.log(error);


        message.style.color="red";

        message.innerHTML="Server Error";


    });



});