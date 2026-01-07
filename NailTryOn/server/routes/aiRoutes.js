const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const upload = require('../middleware/uploadImage');
const { protect } = require('../middleware/authMiddleware');

// Endpoint for AI recommendations based on image upload and style preferences
router.post('/recommend', protect, upload.single('handImage'), aiController.getAIRecommendations);

module.exports = router;
