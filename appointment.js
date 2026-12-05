
const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
    name: String,
    dob: String,
    number: String,
    address: String,
    problem: String,
    doctor: String,
    date: String,
    time: String,
    token: Number,
    status: {
        type: String,
        default: "Pending"
    }
});

const Appointment = mongoose.model("Appointment", appointmentSchema);

module.exports = Appointment;
