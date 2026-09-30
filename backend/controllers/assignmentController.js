const pool = require("../config/db");


// Get all assignments for logged-in student
const getAssignments = async (req, res) => {

    try {

        const { student_id } = req.query;

        if (!student_id) {
            return res.status(400).json({
                message: "student_id is required"
            });
        }

        const result = await pool.query(
            `
            SELECT
                assignments.id,
                assignments.title,
                assignments.description,
                assignments.due_date,
                assignments.status,
                subjects.subject_code,
                subjects.title AS subject_title
            FROM assignments
            JOIN subjects
                ON assignments.subject_id = subjects.id
            WHERE assignments.student_id = $1
            ORDER BY assignments.due_date ASC
            `,
            [student_id]
        );

        res.json({
            assignments: result.rows
        });

    } catch (error) {

        console.error("Get assignments error:", error.message);

        res.status(500).json({
            message: "Failed to get assignments"
        });

    }

};


// Create assignment
const createAssignment = async (req, res) => {

    try {

        const {
            student_id,
            subject_id,
            title,
            description,
            due_date,
            status
        } = req.body;


        if (
            !student_id ||
            !subject_id ||
            !title ||
            !due_date
        ) {

            return res.status(400).json({
                message: "Student, subject, title and due date are required"
            });

        }


        const result = await pool.query(
            `
            INSERT INTO assignments
            (
                student_id,
                subject_id,
                title,
                description,
                due_date,
                status
            )
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *
            `,
            [
                student_id,
                subject_id,
                title,
                description || null,
                due_date,
                status || "Pending"
            ]
        );


        res.status(201).json({

            message: "Assignment created successfully",

            assignment: result.rows[0]

        });


    } catch (error) {

        console.error("Create assignment error:", error.message);

        res.status(500).json({
            message: "Failed to create assignment"
        });

    }

};


module.exports = {
    getAssignments,
    createAssignment
};