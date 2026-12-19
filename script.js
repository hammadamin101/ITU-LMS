import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";


console.log("Firebase initialized successfully");


// Change Login and Registration Form

window.changeForm = function () {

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
};


// Registration

window.register = async function () {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    if (name == "" || email == "" || password == "") {

        alert("Please fill all fields");
        return;
    }

    if (password.length < 6) {

        alert("Password must contain at least 6 characters");
        return;
    }

    try {

        let result = await createUserWithEmailAndPassword(
            auth, email, password
        );

        let user = result.user;

        await updateProfile(user, {
            displayName: name
        });

        await setDoc(doc(db, "users", user.uid), {
            name: name,
            email: user.email
        });

        document.getElementById("welcome").innerText =
            "Welcome, " + name + "!";

        alert("Registration Successful");

    }

    catch (error) {

        alert(error.message);
    }

};


// Login

window.login = async function () {

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    if (email == "" || password == "") {

        alert("Enter email and password");
        return;
    }

    try {

        await signInWithEmailAndPassword(
            auth, email, password
        );

        alert("Login Successful");

    }

    catch (error) {

        alert(error.message);
    }

};


// Logout

window.logout = async function () {

    try {

        await signOut(auth);

        document.getElementById("email").value = "";
        document.getElementById("password").value = "";
        document.getElementById("name").value = "";

        if (!document.getElementById("name").hidden) {
            window.changeForm();
        }

        alert("Logged Out Successfully");

    }

    catch (error) {

        alert(error.message);
    }

};


// Check Login Status

onAuthStateChanged(auth, function (user) {

    if (user) {

        document.getElementById("loginPage").hidden = true;

        document.getElementById("mainPage").hidden = false;

        document.getElementById("welcome").innerText =
            "Welcome, " + (user.displayName || user.email) + "!";

        window.showPage("dashboard");
    }

    else {

        document.getElementById("loginPage").hidden = false;

        document.getElementById("mainPage").hidden = true;
    }

});


// Navigation

window.showPage = function (pageName) {

    document.getElementById("dashboard").hidden = true;

    document.getElementById("courses").hidden = true;

    document.getElementById("assignments").hidden = true;

    document.getElementById("courseDetails").hidden = true;

    document.getElementById(pageName).hidden = false;

};


// Course functionality will be added later

window.addCourse = function () {

    alert("Course management will be added next.");

};


// Assignment functionality will be added later

window.addAssignment = function () {

    alert("Assignment management will be added next.");

};