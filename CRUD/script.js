let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

function generateID() {
    return "STU" + Math.floor(1000 + Math.random() * 9000);
}

function getGrade(marks) {
    if (marks >= 80) return "A";
    if (marks >= 60) return "B";
    return "C";
}

function displayStudents() {
    studentList.innerHTML = "";

    students.forEach((student, index) => {
        studentList.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.department}</td>
                <td>
                    <span class="grade grade-${student.grade}">
                        ${student.grade}
                    </span>
                </td>
                <td>
                    <button class="action-btn edit" onclick="editStudent(${index})">Edit</button>
                    <button class="action-btn delete" onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const department = document.getElementById("department").value;
    const marks = document.getElementById("marks").value;

    const grade = getGrade(marks);

    if (editIndex === null) {
        // Create New
        students.push({
            id: generateID(),
            name, email, department, marks, grade
        });
    } else {
        // Update Existing
        students[editIndex] = {
            ...students[editIndex],
            name, email, department, marks, grade
        };
        editIndex = null;
        document.getElementById("saveBtn").innerText = "Save Student";
    }

    localStorage.setItem("students", JSON.stringify(students));
    form.reset();
    displayStudents();
});

window.editStudent = function(index) {
    const student = students[index];
    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("department").value = student.department;
    document.getElementById("marks").value = student.marks;
    
    editIndex = index;
    document.getElementById("saveBtn").innerText = "Update Student";
};

window.deleteStudent = function(index) {
    if(confirm("Are you sure you want to delete this record?")) {
        students.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(students));
        displayStudents();
    }
};

// Initial Render
displayStudents();