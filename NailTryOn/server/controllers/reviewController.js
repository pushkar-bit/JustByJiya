const Review = require('../models/Review');
const User = require('../models/User');

// GET all reviews
exports.getReviews = async (req, res) => {
    try {
        const reviews = await Review.find().sort({ date: -1 });
        res.json(reviews);
    } catch (err) {
        console.error('Get Reviews Error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

// POST add review
exports.addReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const user = await User.findById(req.user.id);

        if (!user) return res.status(404).json({ message: 'User not found' });

        const newReview = new Review({
            user: user._id,
            username: user.username,
            rating,
            comment,
            isVerified: false // Future logic: check if user purchased product
        });

        const review = await newReview.save();
        res.json(review);
    } catch (err) {
        console.error('Add Review Error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

// DELETE review (Admin only)
exports.deleteReview = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) return res.status(404).json({ message: 'Review not found' });

        // Ensure only admins can delete
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized - Admin only' });
        }

        await Review.findByIdAndDelete(req.params.id);
        res.json({ message: 'Review removed' });
    } catch (err) {
        console.error('Delete Review Error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};
