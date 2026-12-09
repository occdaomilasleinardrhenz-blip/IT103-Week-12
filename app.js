// Student Subjects Array
let subjects = ["IT103", "IT104", "GE005", "MATH101", "ENG101"];

// Student Information Object
let student = {
    id: "OCC-2026-001",
    name: "Leinard Rhenz Daomilas",
    course: "BSIT",
    yearLevel: 1,
    email: "student@gmail.com",
    isEnrolled: true
};

// Display Subjects
function displaySubjects() {
    let subjectList = document.getElementById("subjectList");

    subjectList.innerHTML = "";

    for (let i = 0; i < subjects.length; i++) {
        subjectList.innerHTML += `<li>${subjects[i]}</li>`;
    }
}

// Display Student Profile
function displayProfile() {
    let profile = document.getElementById("profile");

    profile.innerHTML = `
        <p><strong>ID:</strong> ${student.id}</p>
        <p><strong>Name:</strong> ${student.name}</p>
        <p><strong>Course:</strong> ${student.course}</p>
        <p><strong>Year Level:</strong> ${student.yearLevel}</p>
        <p><strong>Email:</strong> ${student.email}</p>
        <p><strong>Enrolled:</strong> ${student.isEnrolled}</p>
    `;
}

// Change One Subject
document.getElementById("changeSubjectBtn").addEventListener("click", function() {
    subjects[2] = "GE006";
    displaySubjects();
});

// Update Student Information
document.getElementById("updateStudentBtn").addEventListener("click", function() {
    student.yearLevel = 2;
    displayProfile();
});

// Initial Display
displaySubjects();
displayProfile();