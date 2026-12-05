
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Appointment = require("./models/Appointment");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Frontend files connect karna
app.use(express.static(__dirname));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error.message);
    });

// Save Appointment
app.post("/api/appointments", async function(req, res) {
    try {
        let patient = new Appointment(req.body);

        await patient.save();

        res.json({
            message: "Appointment saved successfully!",
            patient: patient
        });

    } catch (error) {
        console.log("MongoDB Save Error:", error);

        res.status(500).json({
            message: "Error saving appointment",
            error: error.message
        });
    }
});
// Get All Appointments
app.get("/api/appointments", async function(req, res) {
    try {
        const appointments = await Appointment.find();

        res.json(appointments);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching appointments",
            error: error.message
        });
    }
});
// Update Appointment Status
app.put("/api/appointments/:id", async function(req, res) {
    try {
        const allowedFields = [
            "name",
            "number",
            "address",
            "problem",
            "status"
        ];

        const updates = {};

        allowedFields.forEach(function(field) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const updatedPatient = await Appointment.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!updatedPatient) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        res.json({
            message: "Patient updated successfully!",
            patient: updatedPatient
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating patient",
            error: error.message
        });
    }
});
// Delete Appointment
app.delete("/api/appointments/:id", async function(req, res) {
    try {
        const deletedPatient = await Appointment.findByIdAndDelete(
            req.params.id
        );

        if (!deletedPatient) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        res.json({
            message: "Patient deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting patient",
            error: error.message
        });
    }
});
// Test API
app.get("/api/test", function(req, res) {
    res.send("Smart Care Hospital Backend is Working!");
});

// Start Server
app.listen(PORT, function() {
    console.log("Server is running on port " + PORT);
});
