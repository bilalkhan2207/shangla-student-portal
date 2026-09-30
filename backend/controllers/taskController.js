const pool = require("../config/db");


// Get tasks
const getTasks = async (req, res) => {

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
                id,
                title,
                priority,
                is_completed,
                due_date,
                created_at
            FROM tasks
            WHERE student_id = $1
            ORDER BY is_completed ASC, due_date ASC NULLS LAST
            `,
            [student_id]
        );

        res.json({
            tasks: result.rows
        });

    } catch (error) {

        console.error("Get tasks error:", error.message);

        res.status(500).json({
            message: "Failed to get tasks"
        });

    }

};


// Create task
const createTask = async (req, res) => {

    try {

        const {
            student_id,
            title,
            priority,
            due_date
        } = req.body;

        if (!student_id || !title) {

            return res.status(400).json({
                message: "Student and title are required"
            });

        }

        const result = await pool.query(
            `
            INSERT INTO tasks
            (
                student_id,
                title,
                priority,
                due_date
            )
            VALUES ($1, $2, $3, $4)
            RETURNING *
            `,
            [
                student_id,
                title,
                priority || "Medium",
                due_date || null
            ]
        );

        res.status(201).json({
            message: "Task created successfully",
            task: result.rows[0]
        });

    } catch (error) {

        console.error("Create task error:", error.message);

        res.status(500).json({
            message: "Failed to create task"
        });

    }

};


// Complete task
const completeTask = async (req, res) => {

    try {

        const { id } = req.params;

        const result = await pool.query(
            `
            UPDATE tasks
            SET
                is_completed = NOT is_completed,
                updated_at = NOW()
            WHERE id = $1
            RETURNING *
            `,
            [id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Task not found"
            });

        }

        res.json({
            message: "Task updated successfully",
            task: result.rows[0]
        });

    } catch (error) {

        console.error("Complete task error:", error.message);

        res.status(500).json({
            message: "Failed to update task"
        });

    }

};


// Delete task
const deleteTask = async (req, res) => {

    try {

        const { id } = req.params;

        const result = await pool.query(
            `
            DELETE FROM tasks
            WHERE id = $1
            RETURNING id
            `,
            [id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Task not found"
            });

        }

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {

        console.error("Delete task error:", error.message);

        res.status(500).json({
            message: "Failed to delete task"
        });

    }

};


module.exports = {
    getTasks,
    createTask,
    completeTask,
    deleteTask
};