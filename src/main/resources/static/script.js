const URL = "http://localhost:8081/students";

// ---------------- SAVE STUDENT ----------------
function saveStudent() {

    const student = {
        id: document.getElementById("id").value,
        name: document.getElementById("name").value,
        department: document.getElementById("department").value,
        email: document.getElementById("email").value,
        age: document.getElementById("age").value
    };

    fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })
    .then(res => res.json())
    .then(data => {
        alert("Student Saved Successfully");
        clearForm();
        loadStudents();
    });
}


// ---------------- VIEW ALL STUDENTS ----------------
function loadStudents() {

    fetch(URL)
    .then(res => res.json())
    .then(data => {

        let rows = "";

        data.forEach(student => {

            rows += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.department}</td>
                    <td>${student.email}</td>
                    <td>${student.age}</td>
                </tr>
            `;

        });

        document.getElementById("studentTable").innerHTML = rows;

    });

}


// ---------------- SEARCH STUDENT ----------------
function searchStudent() {

    let id = document.getElementById("id").value;

    if(id==""){
        alert("Enter Student ID");
        return;
    }

    fetch(URL + "/" + id)

    .then(res => {

        if(!res.ok){
            throw new Error("Student Not Found");
        }

        return res.json();

    })

    .then(student => {

        document.getElementById("name").value = student.name;
        document.getElementById("department").value = student.department;
        document.getElementById("email").value = student.email;
        document.getElementById("age").value = student.age;

    })

    .catch(err => {

        alert("Student Not Found");

    });

}


// ---------------- UPDATE STUDENT ----------------
function updateStudent() {

    let id = document.getElementById("id").value;

    const student = {

        id: id,
        name: document.getElementById("name").value,
        department: document.getElementById("department").value,
        email: document.getElementById("email").value,
        age: document.getElementById("age").value

    };

    fetch(URL + "/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(student)

    })

    .then(res => res.json())

    .then(data => {

        alert("Student Updated Successfully");

        clearForm();

        loadStudents();

    });

}


// ---------------- DELETE STUDENT ----------------
function deleteStudent() {

    let id = document.getElementById("id").value;

    if(id==""){
        alert("Enter Student ID");
        return;
    }

    if(confirm("Are you sure you want to delete this student?")){

        fetch(URL + "/" + id, {

            method: "DELETE"

        })

        .then(res => res.text())

        .then(msg => {

            alert(msg);

            clearForm();

            loadStudents();

        });

    }

}


// ---------------- CLEAR FORM ----------------
function clearForm(){

    document.getElementById("id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("department").value = "";
    document.getElementById("email").value = "";
    document.getElementById("age").value = "";

}