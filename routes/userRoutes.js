const express = require('express');
const { signup, login, refreshToken, logout } = require('../controllers/userController');
const { verifyToken, isAdmin } = require('../middleware/userMiddleware');

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/refresh-token', refreshToken);
router.post('/logout',verifyToken, logout);

module.exports = router;