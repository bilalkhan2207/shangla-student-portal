const express = require("express");

const {
    getSubjects,
    createSubject,
    deleteSubject
} = require("../controllers/subjectController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();


// =====================================
// GET ALL SUBJECTS
// GET /api/subjects
// =====================================

router.get(
    "/",
    protect,
    getSubjects
);


// =====================================
// CREATE SUBJECT - ADMIN ONLY
// POST /api/subjects
// =====================================

router.post(
    "/",
    protect,
    adminOnly,
    createSubject
);


// =====================================
// DELETE SUBJECT - ADMIN ONLY
// DELETE /api/subjects/:id
// =====================================

router.delete(
    "/:id",
    protect,
    adminOnly,
    deleteSubject
);


module.exports = router;