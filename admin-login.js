let loginForm = document.getElementById("adminLoginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "12345") {

        document.getElementById("loginMessage").textContent =
            "Login Successful!";

        window.location.href = "admin.html";

    } else {

        document.getElementById("loginMessage").textContent =
            "Invalid Username or Password!";

    }

});