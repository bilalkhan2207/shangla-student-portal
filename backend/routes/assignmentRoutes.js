const express = require("express");

const {
    getAssignments,
    createAssignment
} = require("../controllers/assignmentController");

const router = express.Router();


// Get assignments
router.get("/", getAssignments);


// Create assignment
router.post("/", createAssignment);


module.exports = router;