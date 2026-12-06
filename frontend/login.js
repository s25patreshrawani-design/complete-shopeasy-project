document.getElementById("loginForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email !== "" && password !== "") {
        document.getElementById("message").innerText =
            "Login form submitted successfully!";
    }

});