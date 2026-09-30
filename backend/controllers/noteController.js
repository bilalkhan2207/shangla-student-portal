const pool = require("../config/db");

// Get notes
const getNotes = async (req, res) => {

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
                notes.id,
                notes.title,
                notes.content,
                notes.created_at,
                subjects.subject_code,
                subjects.title AS subject_title
            FROM notes
            JOIN subjects
                ON notes.subject_id = subjects.id
            WHERE notes.student_id = $1
            ORDER BY notes.created_at DESC
            `,
            [student_id]
        );

        res.json({
            notes: result.rows
        });

    } catch (error) {

        console.error("Get notes error:", error.message);

        res.status(500).json({
            message: "Failed to get notes"
        });

    }

};


// Create note
const createNote = async (req, res) => {

    try {

        const {
            student_id,
            subject_id,
            title,
            content
        } = req.body;

        if (
            !student_id ||
            !subject_id ||
            !title ||
            !content
        ) {

            return res.status(400).json({
                message: "Student, subject, title and content are required"
            });

        }

        const result = await pool.query(
            `
            INSERT INTO notes
            (
                student_id,
                subject_id,
                title,
                content
            )
            VALUES ($1, $2, $3, $4)
            RETURNING *
            `,
            [
                student_id,
                subject_id,
                title,
                content
            ]
        );

        res.status(201).json({

            message: "Note created successfully",

            note: result.rows[0]

        });

    } catch (error) {

        console.error("Create note error:", error.message);

        res.status(500).json({
            message: "Failed to create note"
        });

    }

};


module.exports = {
    getNotes,
    createNote
};