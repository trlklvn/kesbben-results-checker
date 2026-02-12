const express = require('express');
const { login, activateStudent } = require('../controllers/authController');
const router = express.Router();

router.post('/login', login);
router.post('/activate', activateStudent);

module.exports = router;
