
document.getElementById("appointmentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let dob = document.getElementById("dob").value;
    let number = document.getElementById("number").value;
    let address = document.getElementById("address").value;
    let problem = document.getElementById("problem").value;
    let doctor = document.getElementById("doctor").value;
    let appointmentDate = document.getElementById("appointmentDate").value;
    let appointmentTime = document.getElementById("appointmentTime").value;

    let tokenNumber = Math.floor(Math.random() * 9000) + 1000;
    let patient = {
    name: name,
    dob: dob,
    number: number,
    address: address,
    problem: problem,
    doctor: doctor,
    date: appointmentDate,
    time: appointmentTime,
    token: tokenNumber,
    status: "Pending"
};
let appointments = JSON.parse(
    localStorage.getItem("appointments")
) || [];

appointments.push(patient);
fetch("http://localhost:3000/api/appointments", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(patient)
})
.then(response => response.json())
.then(data => {
    console.log("Server Response:", data);
})
.catch(error => {
    console.log("Error:", error);
});
localStorage.setItem(
    "appointments",
    JSON.stringify(appointments)
);
document.getElementById("message").innerHTML =
    "<h3>Appointment Confirmed!</h3>" +
    "Patient Name: " + name + "<br>" +
    "Doctor: " + doctor + "<br>" +
    "Date: " + appointmentDate + "<br>" +
    "Time: " + appointmentTime + "<br>" +
    "Token Number: " + tokenNumber;

document.getElementById("appointmentForm").reset();

    console.log(name, dob, number, address, problem, doctor, appointmentDate, appointmentTime);

});
