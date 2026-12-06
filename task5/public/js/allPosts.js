const postList = document.getElementById("postList");


// Check Login

const user = JSON.parse(localStorage.getItem("user"));

if(!user){

    window.location.href = "login.html";

}



// Load Posts

function loadPosts(){


    fetch("/api/posts")


    .then(response => response.json())


    .then(posts => {


        postList.innerHTML = "";


        if(posts.length === 0){

            postList.innerHTML = 
            "<h3>No Posts Available</h3>";

            return;

        }



        posts.forEach(post => {


            postList.innerHTML += `


            <div class="post-card">


                <h3>${post.title}</h3>


                <p>${post.description}</p>


                <small>

                Created:
                ${new Date(post.created_at)
                .toLocaleString()}

                </small>


                <br><br>


                <button 
                class="delete-btn"
                onclick="deletePost(${post.id})">

                Delete

                </button>



            </div>


            `;


        });


    })


    .catch(error=>{


        console.log(error);


        postList.innerHTML =
        "<h3>Error loading posts</h3>";


    });


}




// Delete Post Function

function deletePost(id){


    let confirmDelete =
    confirm("Are you sure you want to delete this post?");


    if(!confirmDelete){

        return;

    }



    fetch("/api/posts/" + id, {


        method:"DELETE"


    })


    .then(response=>response.json())


    .then(data=>{


        alert(data.message);


        loadPosts();


    })


    .catch(error=>{


        console.log(error);


        alert("Delete failed");


    });



}





// Logout

document
.getElementById("logoutBtn")
.addEventListener("click",function(e){


    e.preventDefault();


    localStorage.removeItem("user");


    window.location.href="index.html";


});



// Load when page opens

loadPosts();