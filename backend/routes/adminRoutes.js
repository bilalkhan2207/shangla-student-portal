const express = require("express");

const {
    getStats,
    getStudents,
    updateStudentStatus
} = require("../controllers/adminController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();


// ===============================
// ADMIN AUTHENTICATION
// ===============================

router.use(protect, adminOnly);


// ===============================
// ADMIN STATISTICS
// GET /api/admin/stats
// ===============================

router.get(
    "/stats",
    getStats
);


// ===============================
// GET ALL STUDENTS
// GET /api/admin/students
// ===============================

router.get(
    "/students",
    getStudents
);


// ===============================
// ACTIVATE / DEACTIVATE STUDENT
// PATCH /api/admin/students/:id/status
// ===============================

router.patch(
    "/students/:id/status",
    updateStudentStatus
);


module.exports = router;