const { readDB, writeDB } = require('../db/utils');

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const login = async (req, res) => {
    const { id, pin } = req.body;
    console.log(`[AUTH] Login attempt - ID: ${id}`);
    const db = readDB();

    // Helper to check password
    const checkPassword = async (user, inputPin) => {
        // Handle legacy plain text (if any left) or hashed
        if (user.password.startsWith('$2b$')) {
            const match = await bcrypt.compare(inputPin, user.password);
            console.log(`[AUTH] Hash compare for ${user.id}: ${match}`);
            return match;
        }
        console.log(`[AUTH] Plain compare for ${user.id}`);
        return user.password === inputPin; // Fallback (should be migrated)
    };

    // 1. Check if user is an Admin
    const admin = db.users.find(u => u.id.toLowerCase() === id.toLowerCase());
    if (admin && await checkPassword(admin, pin)) {
        const token = jwt.sign({ id: admin.id, role: 'admin' }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
        return res.json({ success: true, token, user: { id: admin.id, name: admin.name, role: 'admin' } });
    }

    // 2. Check if user is a Student
    const student = db.students.find(s => s.id.toLowerCase() === id.toLowerCase());
    // Logic: use 'password' field if exists, else 'pin' field (though migration unified to 'password')
    // Our migration script hashed 'password' logic.
    // If student has a separate 'pin' field that is NOT the password, we should check 'password'.
    // In database.json we see "pin": "1234", "password": "123".
    // Wait, the migration script hashed BOTH if they existed.
    // Let's rely on 'password' field for auth.
    if (student) {
        const passwordField = student.password || student.pin;
        let isValid = false;
        if (passwordField.startsWith('$2b$')) {
            isValid = await bcrypt.compare(pin, passwordField);
        } else {
            isValid = passwordField === pin;
        }

        if (isValid) {
            const token = jwt.sign({ id: student.id, role: 'student' }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
            return res.json({ success: true, token, user: { id: student.id, name: student.name, role: 'student', program: student.program } });
        }
    }

    // 3. Login Failed
    return res.status(401).json({ success: false, message: 'Invalid Credentials' });
};

const crypto = require('crypto');
const { sendEmail } = require('../services/emailService');

// Student Activation: Verify details, Generate PIN, Email it
const activateStudent = async (req, res) => {
    const { id, email } = req.body;
    console.log(`[AUTH] Activation Request - ID: ${id}, Email: ${email}`);

    const db = readDB();
    const student = db.students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ success: false, message: 'Student ID not found in system.' });
    }

    // Generate Random 6-char PIN (Alphanumeric)
    const pin = crypto.randomBytes(3).toString('hex').toUpperCase(); // 3 bytes = 6 hex chars

    // Hash PIN
    const hashedPin = await bcrypt.hash(pin, 10);

    // Update Student Record
    student.password = hashedPin;
    // We could store the email if we want to validte it later: student.email = email;

    if (writeDB(db)) {
        // Send Email
        const sent = await sendEmail(email, 'Your Results Checker PIN', `Hello ${student.name},\n\nYour PIN is: ${pin}\n\nUse this PIN to login.`);

        if (sent) {
            // FOR PROTOTYPE/DEMO ONLY: Return PIN in response so user can see it without checking server logs
            res.json({ success: true, message: `PIN sent to ${email}.`, debugPin: pin });
        } else {
            res.status(500).json({ success: false, message: 'Failed to send email.' });
        }
    } else {
        res.status(500).json({ success: false, message: 'Database error updating PIN.' });
    }
};

module.exports = {
    login,
    activateStudent
};
