const express = require('express');
const {
    getAllStudents,
    getStudentSemesters,
    getSemesterResults,
    saveResults,
    registerStudent,
    deleteStudent
} = require('../controllers/dataController');

const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// Public / Student Routes (Ideally verifyToken here too if students need to be logged in)
router.get('/students', getAllStudents); // Used forDropdown (maybe protect?)
router.get('/students/:id/semesters', verifyToken, getStudentSemesters);
router.get('/results/:id/:semester', verifyToken, getSemesterResults);

// Admin Routes (Protected)
router.post('/results', verifyToken, isAdmin, saveResults);
router.post('/students', verifyToken, isAdmin, registerStudent);
router.delete('/students/:id', verifyToken, isAdmin, deleteStudent);

module.exports = router;
