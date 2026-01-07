const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');
const { protectAdmin } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected Admin Overview
router.get('/admin/overview', protectAdmin, (req, res) => {
    res.json({ message: 'Welcome Admin Pushkar' });
});

module.exports = router;
