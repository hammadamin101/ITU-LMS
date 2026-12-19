import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc,
    onSnapshot,
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";


let courses = [];

let stopListening = null;


// Add Course

window.addCourse = async function () {

    let name = document.getElementById("courseName").value.trim();

    let code = document.getElementById("courseCode").value.trim();

    let instructor = document.getElementById("instructor").value.trim();

    let description =
        document.getElementById("courseDescription").value.trim();


    if (name == "" || code == "" ||
        instructor == "" || description == "") {

        alert("Please fill all fields");
        return;
    }

    if (!auth.currentUser) {
        alert("Please login first");
        return;
    }

    try {

        await addDoc(collection(db, "courses"), {

            courseName: name,
            courseCode: code,
            instructor: instructor,
            description: description,
            createdBy: auth.currentUser.uid

        });

        alert("Course Added Successfully");

        document.getElementById("courseName").value = "";
        document.getElementById("courseCode").value = "";
        document.getElementById("instructor").value = "";
        document.getElementById("courseDescription").value = "";

    }

    catch (error) {

        alert(error.message);

    }

};


// Load Courses from Firebase

export function loadCourses() {

    if (stopListening) {
        stopListening();
    }

    stopListening = onSnapshot(

        collection(db, "courses"),

        function (snapshot) {

            courses = [];

            snapshot.forEach(function (record) {

                let course = record.data();

                course.id = record.id;

                courses.push(course);

            });

            displayCourses();

        },

        function (error) {

            alert(error.message);

        }

    );

}


// Display Courses

function displayCourses() {

    let list = document.getElementById("courseList");

    list.innerHTML = "";

    document.getElementById("totalCourses").innerText =
        courses.length;


    let select = document.getElementById("selectCourse");

    select.innerHTML = '<option value="">Select Course</option>';


    if (courses.length == 0) {

        list.innerText = "No courses available.";

    }


    for (let i = 0; i < courses.length; i++) {

        let course = courses[i];

        let box = document.createElement("div");

        box.className = "box";


        let title = document.createElement("h2");

        title.innerText = course.courseName;

        box.appendChild(title);


        let code = document.createElement("p");

        code.innerText = "Course Code: " + course.courseCode;

        box.appendChild(code);


        let teacher = document.createElement("p");

        teacher.innerText = "Instructor: " + course.instructor;

        box.appendChild(teacher);


        let button = document.createElement("button");

        button.innerText = "View Details";

        button.onclick = function () {

            viewCourse(course);

        };

        box.appendChild(button);


        if (course.createdBy == auth.currentUser.uid) {

            let editButton = document.createElement("button");

            editButton.innerText = "Edit Course";

            editButton.style.marginLeft = "10px";

            editButton.onclick = function () {

                editCourse(course);

            };

            box.appendChild(editButton);


            let option = document.createElement("option");

            option.value = course.id;

            option.innerText = course.courseName;

            select.appendChild(option);

        }

        list.appendChild(box);

    }

}


// View Course Details

function viewCourse(course) {

    window.showPage("courseDetails");

    let details = document.getElementById("detailsBox");

    details.innerText =

        "Course Name: " + course.courseName +

        "\n\nCourse Code: " + course.courseCode +

        "\n\nInstructor: " + course.instructor +

        "\n\nDescription: " + course.description;

}


// Edit Course

async function editCourse(course) {

    let name = prompt("Course Name", course.courseName);

    if (!name || !name.trim()) {
        return;
    }

    let code = prompt("Course Code", course.courseCode);

    if (!code || !code.trim()) {
        return;
    }

    let instructor = prompt("Instructor Name", course.instructor);

    if (!instructor || !instructor.trim()) {
        return;
    }

    let description = prompt("Description", course.description);

    if (!description || !description.trim()) {
        return;
    }

    try {

        await updateDoc(doc(db, "courses", course.id), {

            courseName: name.trim(),
            courseCode: code.trim(),
            instructor: instructor.trim(),
            description: description.trim()

        });

        alert("Course Updated Successfully");

    }

    catch (error) {

        alert(error.message);

    }

}


// Stop loading courses after logout

export function clearCourses() {

    if (stopListening) {

        stopListening();

        stopListening = null;

    }

    courses = [];

    document.getElementById("courseList").innerHTML = "";

    document.getElementById("detailsBox").innerText = "";

    document.getElementById("totalCourses").innerText = "0";

    document.getElementById("selectCourse").innerHTML =
        '<option value="">Select Course</option>';

}