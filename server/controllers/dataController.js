const { readDB, writeDB } = require('../db/utils');

// Get all students (for Admin Dropdown)
const getAllStudents = (req, res) => {
    const db = readDB();
    const students = db.students.map(s => ({
        id: s.id,
        name: s.name,
        program: s.program,
        level: s.level
    }));
    res.json(students);
};

// Get a single student's semesters (for Student Dashboard)
const getStudentSemesters = (req, res) => {
    const { id } = req.params;
    const db = readDB();

    // Check if student exists
    const student = db.students.find(s => s.id === id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    // Find all results for this student
    const studentResults = db.results.filter(r => r.studentId === id);
    const semesters = studentResults.map(r => r.semester);

    res.json({ student: { name: student.name, id: student.id }, semesters });
};

// Get results for a specific semester
const getSemesterResults = (req, res) => {
    const { id, semester } = req.params;
    const db = readDB();

    const result = db.results.find(r => r.studentId === id && r.semester === semester);

    if (result) {
        res.json(result);
    } else {
        res.status(404).json({ message: 'No results found for this semester.' });
    }
};

// Admin: Save/Publish Results
const saveResults = (req, res) => {
    const { studentId, semester, courses } = req.body;

    // Validate Scores
    if (courses && courses.some(c => c.score < 0 || c.score > 100)) {
        return res.status(400).json({ success: false, message: 'All scores must be between 0 and 100.' });
    }

    const db = readDB();

    // Check if result index exists
    const index = db.results.findIndex(r => r.studentId === studentId && r.semester === semester);

    if (index !== -1) {
        // Update existing
        db.results[index].courses = courses;
    } else {
        // Create new
        db.results.push({ studentId, semester, courses });
    }

    if (writeDB(db)) {
        res.json({ success: true, message: 'Results published successfully!' });
    } else {
        res.status(500).json({ success: false, message: 'Failed to save results.' });
    }
};

// Admin: Delete Student
const deleteStudent = (req, res) => {
    const { id } = req.params;
    const db = readDB();

    const studentIndex = db.students.findIndex(s => s.id === id);
    if (studentIndex === -1) {
        return res.status(404).json({ success: false, message: 'Student not found.' });
    }

    // Remove Student
    db.students.splice(studentIndex, 1);

    // Remove associated results
    const initialResultCount = db.results.length;
    db.results = db.results.filter(r => r.studentId !== id);

    if (writeDB(db)) {
        res.json({ success: true, message: 'Student and their results deleted successfully.' });
    } else {
        res.status(500).json({ success: false, message: 'Failed to delete student.' });
    }
};

const bcrypt = require('bcryptjs');

// ... existing imports ...

// Admin: Register New Student
const registerStudent = async (req, res) => {
    console.log('[API] Register Student Request:', req.body);
    const { id, name, program, level, pin } = req.body;

    // Input Validation
    if (!id || !name || !program || !pin) {
        return res.status(400).json({ success: false, message: 'All fields (ID, Name, Program, PIN) are required.' });
    }

    // ID Format Check: 7 digits
    if (!/^\d{7}$/.test(id)) {
        return res.status(400).json({ success: false, message: 'Student ID must be exactly 7 digits (e.g., 1234567).' });
    }

    const db = readDB();

    if (db.students.find(s => s.id === id)) {
        return res.status(400).json({ success: false, message: 'Student ID already exists.' });
    }

    try {
        const hashedPassword = await bcrypt.hash(pin, 10);
        // We save 'pin' as plain text for display (if needed by admin policy) OR we only save 'password'.
        // For security, strictly we should only save hash.
        // But for this use case, let's update 'password' field with hash.
        // And keep 'pin' for reference ONLY if acceptable? No, let's be secure.
        // But wait, the admin dashboard shows students... does it show PINs?
        // Let's check AdminDashboard.
        // Actually, let's overwrite 'password' and keep 'pin' as hidden or hashed too?
        // Simpler: `password` = hash. `pin` = hash (or remove pin field).
        // Let's make `password` the source of truth.

        const newStudent = {
            id,
            name,
            program,
            level: level || '100',
            password: hashedPassword // Secure storage
            // pin: pin // OPTIONAL: Remove checking this in raw text
        };

        db.students.push(newStudent);

        if (writeDB(db)) {
            res.json({ success: true, message: `Student ${name} registered successfully!` });
        } else {
            res.status(500).json({ success: false, message: 'Failed to save student.' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error hashing password.' });
    }
};

module.exports = {
    getAllStudents,
    getStudentSemesters,
    getSemesterResults,
    saveResults,
    registerStudent,
    deleteStudent
};
