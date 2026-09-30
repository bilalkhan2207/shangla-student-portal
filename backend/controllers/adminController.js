const pool = require("../config/db");

const getStats = async (req, res) => {
    try {
        const students = await pool.query(
            `SELECT COUNT(*) FROM users WHERE role = 'student'`
        );

        const subjects = await pool.query(
            `SELECT COUNT(*) FROM subjects`
        );

        const assignments = await pool.query(
            `SELECT COUNT(*) FROM assignments`
        );

        const notes = await pool.query(
            `SELECT COUNT(*) FROM notes`
        );

        res.json({
            students: Number(students.rows[0].count),
            subjects: Number(subjects.rows[0].count),
            assignments: Number(assignments.rows[0].count),
            notes: Number(notes.rows[0].count)
        });

    } catch (error) {
        console.error("Admin stats error:", error.message);

        res.status(500).json({
            message: "Failed to load admin statistics"
        });
    }
};

const getStudents = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                users.id,
                users.email,
                users.role,
                users.is_active,
                profiles.full_name,
                profiles.student_id,
                profiles.department,
                profiles.semester
            FROM users
            LEFT JOIN profiles
                ON users.id = profiles.user_id
            WHERE users.role = 'student'
            ORDER BY profiles.full_name ASC
        `);

        res.json({
            students: result.rows
        });

    } catch (error) {
        console.error("Get students error:", error.message);

        res.status(500).json({
            message: "Failed to load students"
        });
    }
};

module.exports = {
    getStats,
    getStudents
};
const updateStudentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { is_active } = req.body;

        const result = await pool.query(
            `UPDATE users
             SET is_active = $1,
                 updated_at = NOW()
             WHERE id = $2
             AND role = 'student'
             RETURNING id, email, role, is_active`,
            [is_active, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: is_active
                ? "Student activated successfully"
                : "Student deactivated successfully",
            student: result.rows[0]
        });

    } catch (error) {
        console.error(
            "Update student status error:",
            error.message
        );

        res.status(500).json({
            message: "Failed to update student status"
        });
    }
};
module.exports = {
    getStats,
    getStudents,
    updateStudentStatus
};