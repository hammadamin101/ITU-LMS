// Change between Login and Registration

function changeForm() {

    let name = document.getElementById("name");
    let title = document.getElementById("formTitle");
    let loginButton = document.getElementById("loginButton");
    let registerButton = document.getElementById("registerButton");
    let text = document.getElementById("changeText");

    if (name.hidden) {

        name.hidden = false;
        title.innerText = "Register";

        loginButton.hidden = true;
        registerButton.hidden = false;

        text.innerText = "Already have an account? Login";
    }

    else {

        name.hidden = true;
        title.innerText = "Login";

        loginButton.hidden = false;
        registerButton.hidden = true;

        text.innerText = "Create an account";
    }
}


// Temporary Login for interface testing

function login() {

    document.getElementById("loginPage").hidden = true;

    document.getElementById("mainPage").hidden = false;

    showPage("dashboard");
}


// Temporary Registration

function register() {

    alert("Registration will be connected with Firebase.");

    changeForm();
}


// Navigation

function showPage(pageName) {

    document.getElementById("dashboard").hidden = true;
    document.getElementById("courses").hidden = true;
    document.getElementById("assignments").hidden = true;
    document.getElementById("courseDetails").hidden = true;

    document.getElementById(pageName).hidden = false;
}


// Logout

function logout() {

    document.getElementById("mainPage").hidden = true;

    document.getElementById("loginPage").hidden = false;
}


// Temporary Course Function

function addCourse() {

    alert("Firebase connection required.");
}


// Temporary Assignment Function

function addAssignment() {

    alert("Firebase connection required.");
}