const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const reviewController = require('../controllers/reviewController');

// @route   GET api/reviews
// @desc    Get all reviews
// @access  Public
router.get('/', reviewController.getReviews);

// @route   POST api/reviews
// @desc    Add a review
// @access  Private
router.post('/', auth, reviewController.addReview);

// @route   DELETE api/reviews/:id
// @desc    Delete a review
// @access  Private/Admin
router.delete('/:id', auth, reviewController.deleteReview);

module.exports = router;
