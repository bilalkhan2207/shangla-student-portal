const pool = require("../config/db");


// =====================================
// GET ALL SUBJECTS
// =====================================

const getSubjects = async (req, res) => {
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
        console.error("Get subjects error:", error);

        res.status(500).json({
            message: "Failed to get subjects",
            error: error.message
        });
    }
};


// =====================================
// CREATE SUBJECT
// =====================================

const createSubject = async (req, res) => {
    try {
        const {
            subject_code,
            title,
            department,
            credit_hours,
            semester
        } = req.body;

        if (
            !subject_code ||
            !title ||
            !department ||
            !semester
        ) {
            return res.status(400).json({
                message: "Required subject fields are missing"
            });
        }

        const result = await pool.query(
            `
            INSERT INTO subjects
            (
                subject_code,
                title,
                department,
                credit_hours,
                semester,
                created_by
            )
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *
            `,
            [
                subject_code,
                title,
                department,
                credit_hours || 3,
                semester,
                req.user.userId
            ]
        );

        res.status(201).json({
            message: "Subject created successfully",
            subject: result.rows[0]
        });

    } catch (error) {
        console.error("Create subject error:", error);

        res.status(500).json({
            message: "Failed to create subject",
            error: error.message
        });
    }
};


// =====================================
// DELETE SUBJECT
// =====================================

const deleteSubject = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `
            DELETE FROM subjects
            WHERE id = $1
            RETURNING id
            `,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Subject not found"
            });
        }

        res.json({
            message: "Subject deleted successfully"
        });

    } catch (error) {
        console.error("Delete subject error:", error);

        res.status(500).json({
            message: "Failed to delete subject",
            error: error.message
        });
    }
};


// =====================================
// EXPORT
// =====================================

module.exports = {
    getSubjects,
    createSubject,
    deleteSubject
};