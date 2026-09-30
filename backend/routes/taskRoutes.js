const express = require("express");

const {
    getTasks,
    createTask,
    completeTask,
    deleteTask
} = require("../controllers/taskController");

const router = express.Router();

router.get("/", getTasks);

router.post("/", createTask);

router.patch("/:id/complete", completeTask);

router.delete("/:id", deleteTask);

module.exports = router;