const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

registerForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Validation
    if (name === "" || email === "" || password === "" || confirmPassword === "") {
        message.style.color = "red";
        message.innerHTML = "Please fill all fields.";
        return;
    }

    if (password !== confirmPassword) {
        message.style.color = "red";
        message.innerHTML = "Passwords do not match.";
        return;
    }

    fetch("/api/users/register", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            email,
            password
        })

    })

    .then(response => response.json())

    .then(data => {

        if (data.success) {

            message.style.color = "green";
            message.innerHTML = data.message;

            registerForm.reset();

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);

        } else {

            message.style.color = "red";
            message.innerHTML = data.message;

        }

    })

    .catch(error => {

        console.log(error);

        message.style.color = "red";
        message.innerHTML = "Something went wrong.";

    });

});