// ===============================
// Registration Validation
// ===============================

const registerForm = document.getElementById("registerForm");

if(registerForm){

    registerForm.addEventListener("submit", function(e){

        let password = document.querySelector(
            "input[name='password']"
        ).value;


        let confirmPassword = document.querySelector(
            "input[name='confirmPassword']"
        ).value;



        if(password !== confirmPassword){

            e.preventDefault();

            alert("Password and Confirm Password do not match!");

            return false;

        }



        if(password.length < 8){

            e.preventDefault();

            alert("Password must contain minimum 8 characters!");

            return false;

        }


    });

}



// ===============================
// Password Show / Hide
// ===============================


function showPassword(id){


    let password =
    document.getElementById(id);



    if(password.type === "password"){

        password.type="text";

    }

    else{

        password.type="password";

    }


}




// ===============================
// Confirm Delete
// ===============================


function confirmDelete(){


    return confirm(
        "Are you sure you want to delete?"
    );


}




// ===============================
// Auto Hide Messages
// ===============================


setTimeout(()=>{


    let msg =
    document.getElementById("message");


    if(msg){

        msg.style.display="none";

    }


},3000);




// ===============================
// Character Counter For Post
// ===============================


let description =
document.getElementById("description");


let counter =
document.getElementById("counter");



if(description && counter){


description.addEventListener("keyup",()=>{


counter.innerHTML =
description.value.length + " characters";


});


}