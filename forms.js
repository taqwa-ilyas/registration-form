
// ==============================
// GET HTML ELEMENTS
// ==============================

const registerBox = document.getElementById("registerBox");
const loginBox = document.getElementById("loginBox");
const welcomeBox = document.getElementById("welcomeBox");

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");


// ==============================
// SHOW REGISTER FORM
// ==============================

function showRegister() {

    registerBox.classList.remove("hidden");
    loginBox.classList.add("hidden");
    welcomeBox.classList.add("hidden");
}


// ==============================
// SHOW LOGIN FORM
// ==============================

function showLogin() {

    registerBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
    welcomeBox.classList.add("hidden");
}


// ==============================
// PASSWORD SHOW / HIDE
// ==============================

function togglePassword(inputId, button) {

    const input = document.getElementById(inputId);

    if (input.type === "password") {

        input.type = "text";
        button.innerText = "Hide";

    } else {

        input.type = "password";
        button.innerText = "Show";
    }
}


// ==============================
// REGISTRATION
// ==============================

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get values

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;


    // Error elements

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError =
        document.getElementById("confirmPasswordError");


    // Clear old errors

    nameError.innerText = "";
    emailError.innerText = "";
    passwordError.innerText = "";
    confirmPasswordError.innerText = "";


    let valid = true;


    // ==============================
    // NAME VALIDATION
    // ==============================

    if (name === "") {

        nameError.innerText = "Name is required.";

        valid = false;
    }


    // ==============================
    // EMAIL VALIDATION
    // ==============================

    if (email === "") {

        emailError.innerText = "Email is required.";

        valid = false;

    } else if (!email.includes("@")) {

        emailError.innerText = "Please enter a valid email.";

        valid = false;
    }


    // ==============================
    // PASSWORD VALIDATION
    // ==============================

    if (password === "") {

        passwordError.innerText = "Password is required.";

        valid = false;

    } else if (password.length < 8) {

        passwordError.innerText =
            "Password must be at least 8 characters.";

        valid = false;
    }


    // ==============================
    // CONFIRM PASSWORD
    // ==============================

    if (confirmPassword === "") {

        confirmPasswordError.innerText =
            "Please confirm your password.";

        valid = false;

    } else if (password !== confirmPassword) {

        confirmPasswordError.innerText =
            "Passwords do not match.";

        valid = false;
    }


    // Stop if validation failed

    if (!valid) {
        return;
    }


    // ==============================
    // SAVE USER
    // ==============================

    const user = {

        name: name,
        email: email,
        password: password
    };


    localStorage.setItem("registeredUser", JSON.stringify(user));


    // Show success message

    alert("Registration successful! Now you can login.");

    // Clear form

    registerForm.reset();

    // Show login

    showLogin();
});


// ==============================
// LOGIN
// ==============================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const loginEmail =
        document.getElementById("loginEmail").value.trim();

    const loginPassword =
        document.getElementById("loginPassword").value;


    const loginEmailError =
        document.getElementById("loginEmailError");

    const loginPasswordError =
        document.getElementById("loginPasswordError");


    // Clear errors

    loginEmailError.innerText = "";
    loginPasswordError.innerText = "";


    // Get saved user

    const savedUser =
        JSON.parse(localStorage.getItem("registeredUser"));


    // Check registration

    if (!savedUser) {

        loginEmailError.innerText =
            "No registered account found.";

        return;
    }


    // Check email

    if (loginEmail !== savedUser.email) {

        loginEmailError.innerText =
            "Email is incorrect.";

        return;
    }


    // Check password

    if (loginPassword !== savedUser.password) {

        loginPasswordError.innerText =
            "Password is incorrect.";

        return;
    }


    // ==============================
    // LOGIN SUCCESS
    // ==============================

    loginForm.reset();

    registerBox.classList.add("hidden");
    loginBox.classList.add("hidden");
    welcomeBox.classList.remove("hidden");


    document.getElementById("welcomeMessage").innerText =
        "Hello " + savedUser.name +
        "! You have successfully logged in.";
});


// ==============================
// LOGOUT
// ==============================

function logout() {

    welcomeBox.classList.add("hidden");

    showLogin();
}

