const express = require('express');
const router = express.Router();
const { register, login, getUser, checkEmail, checkUsername } = require('../controllers/authController');
const { auth } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/user', auth, getUser);
router.get('/check-email', checkEmail);
router.post('/check-username', checkUsername);

module.exports = router;
