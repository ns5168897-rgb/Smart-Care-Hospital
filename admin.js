
let appointments = [];

let container = document.getElementById("patientRecords");
let searchInput = document.getElementById("searchPatient");
// Dashboard Statistics

document.getElementById("totalPatients").textContent =
    appointments.length;

document.getElementById("totalAppointments").textContent =
    appointments.length;

let doctors = [];

appointments.forEach(function(patient) {

    if (!doctors.includes(patient.doctor)) {
        doctors.push(patient.doctor);
    }

});

document.getElementById("totalDoctors").textContent =
    doctors.length;
function updateAppointmentStats() {

    let pending = 0;
    let confirmed = 0;
    let completed = 0;

    appointments.forEach(function(patient) {

        let status = patient.status || "Pending";

        if (status === "Pending") {
            pending++;
        }
        else if (status === "Confirmed") {
            confirmed++;
        }
        else if (status === "Completed") {
            completed++;
        }

    });

    document.getElementById("pendingAppointments").textContent = pending;
    document.getElementById("confirmedAppointments").textContent = confirmed;
    document.getElementById("completedAppointments").textContent = completed;
}
// Display Patient Records
function displayPatients(patientList) {

    container.innerHTML = "";
    
    console.log("Patients to display:", patientList.length);
console.log("Patient container:", container);
    if (patientList.length === 0) {
        container.innerHTML = "No Patient Records Found.";
        return;
    }

    let table = document.createElement("table");

    let headerRow = table.insertRow();

    let headings = [
        "Patient Name",
        "DOB",
        "Mobile",
        "Address",
        "Problem",
        "Doctor",
        "Appointment Date",
        "Time",
        "Token",
        "Status",
        "Action"
    ];

    headings.forEach(function(heading) {
        let th = document.createElement("th");
        th.textContent = heading;
        headerRow.appendChild(th);
    });

    patientList.forEach(function(patient) {

        let row = table.insertRow();

        let details = [
    patient.name,
    patient.dob,
    patient.number,
    patient.address,
    patient.problem,
    patient.doctor,
    patient.date,
    patient.time,
    patient.token
];
        details.forEach(function(detail) {
            let td = document.createElement("td");
            td.textContent = detail;
            row.appendChild(td);
            container.appendChild(table);
        });
// Appointment Status Dropdown

let statusCell = document.createElement("td");

let statusSelect = document.createElement("select");

let statusOptions = [
    "Pending",
    "Confirmed",
    "Completed"
];

statusOptions.forEach(function(status) {

    let option = document.createElement("option");

    option.value = status;
    option.textContent = status;

    if ((patient.status || "Pending") === status) {
        option.selected = true;
    }

    statusSelect.appendChild(option);

});

statusSelect.onchange = async function() {

    try {
        const response = await fetch(
            "http://localhost:3000/api/appointments/" + patient._id,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: statusSelect.value
                })
            }
        );

        const data = await response.json();

        if (response.ok) {
            patient.status = statusSelect.value;
            updateAppointmentStats();
            alert("Status updated successfully!");
        } else {
            alert(data.message);
        }

    } catch (error) {
        console.log("Status Update Error:", error);
    }

};

statusCell.appendChild(statusSelect);
row.appendChild(statusCell);
        // Delete Button
        let td = document.createElement("td");
// View Patient Button

let viewButton = document.createElement("button");

viewButton.textContent = "View";

viewButton.onclick = function() {

    alert(
        "Patient Details\n\n" +
        "Name: " + patient.name + "\n" +
        "DOB: " + patient.dob + "\n" +
        "Mobile: " + patient.number + "\n" +
        "Address: " + patient.address + "\n" +
        "Problem: " + patient.problem + "\n" +
        "Doctor: " + patient.doctor + "\n" +
        "Date: " + patient.date + "\n" +
        "Time: " + patient.time + "\n" +
        "Token: " + patient.token + "\n" +
        "Status: " + (patient.status || "Pending")
    );

};
        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
let editButton = document.createElement("button");

editButton.textContent = "Edit";

editButton.onclick = function() {

    let newName = prompt("Enter Patient Name:", patient.name);

    if (newName === null) return;

    let newNumber = prompt("Enter Mobile Number:", patient.number);

    if (newNumber === null) return;

    let newAddress = prompt("Enter Address:", patient.address);

    if (newAddress === null) return;

    let newProblem = prompt("Enter Problem:", patient.problem);

    if (newProblem === null) return;

    patient.name = newName;
    patient.number = newNumber;
    patient.address = newAddress;
    patient.problem = newProblem;

    fetch("http://localhost:3000/api/appointments/" + patient._id, {
    method: "PUT",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: patient.name,
        number: patient.number,
        address: patient.address,
        problem: patient.problem
    })
})
.then(response => response.json())
.then(data => {
    console.log("Edit Response:", data);
    alert("Patient updated successfully!");
})
.catch(error => {
    console.log("Edit Error:", error);
});

    updateAppointmentStats();
    displayPatients(appointments);
};
    deleteButton.onclick = async function() {
    let confirmDelete = confirm("Are you sure you want to delete this patient?");

    if (confirmDelete) {
        try {
            const response = await fetch(
                "http://localhost:3000/api/appointments/" + patient._id,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (response.ok) {
                appointments = appointments.filter(function(item) {
                    return item._id !== patient._id;
                });

                updateAppointmentStats();
                displayPatients(appointments);

                alert("Patient deleted successfully!");
            } else {
                alert(data.message);
            }

        } catch (error) {
            console.log("Delete Error:", error);
        }
    }
};
        td.appendChild(viewButton);
        td.appendChild(editButton);
        td.appendChild(deleteButton);
        row.appendChild(td);

    });

}
// Search Patient
searchInput.addEventListener("input", function() {

    let searchValue = searchInput.value.toLowerCase();

    let filteredPatients = appointments.filter(function(patient) {

        return (
            String(patient.name).toLowerCase().includes(searchValue) ||
            String(patient.number).includes(searchValue)
        );

    });

    displayPatients(filteredPatients);

});

// Initially Display All Patients
// Fetch Patients from MongoDB
fetch("http://localhost:3000/api/appointments")
.then(response => response.json())
.then(data => {

    appointments = data;

    document.getElementById("totalPatients").textContent =
        appointments.length;

    document.getElementById("totalAppointments").textContent =
        appointments.length;

    let doctors = [];

    appointments.forEach(function(patient) {
        if (!doctors.includes(patient.doctor)) {
            doctors.push(patient.doctor);
        }
    });

    document.getElementById("totalDoctors").textContent =
        doctors.length;

    updateAppointmentStats();
    console.log("Patients loaded:", appointments);
    displayPatients(appointments);

})
.catch(error => {
    console.log("Error loading patients:", error);
});
function logoutAdmin() {
    window.location.href = "admin-login.html";
}
    