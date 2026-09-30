const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./backend/config/db");
const authRoutes = require("./backend/routes/authRoutes");
const assignmentRoutes = require("./backend/routes/assignmentRoutes");
const noteRoutes = require("./backend/routes/noteRoutes");
const taskRoutes = require("./backend/routes/taskRoutes");
const aiRoutes = require("./backend/routes/aiRoutes");
const adminRoutes = require("./backend/routes/adminRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("frontend"));


// Authentication
app.use("/api/auth", authRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/admin", adminRoutes);


// SUBJECTS API - DIRECT ROUTE
app.get("/api/subjects", async (req, res) => {

    try {

        const result = await pool.query(`
            SELECT
                id,
                subject_code,
                title,
                department,
                credit_hours,
                semester
            FROM subjects
            ORDER BY semester, title
        `);

        res.json({
            subjects: result.rows
        });

    } catch (error) {

        console.error("Subjects error:", error.message);

        res.status(500).json({
            message: "Failed to load subjects",
            error: error.message
        });

    }

});


// Home
app.get("/", (req, res) => {

    res.json({
        message: "Shangla Student Portal API is running!"
    });

});


// Database Test
app.get("/test-db", async (req, res) => {

    try {

        const result = await pool.query("SELECT NOW()");

        res.json({
            message: "Database connected successfully!",
            time: result.rows[0].now
        });

    } catch (error) {

        console.error("Database connection error:", error.message);

        res.status(500).json({
            message: "Database connection failed"
        });

    }

});


// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});