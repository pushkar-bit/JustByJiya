const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// GET all favorites for authenticated user
// GET /api/favorites
router.get('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('favorites');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user.favorites);
    } catch (error) {
        console.error("Get Favorites Error:", error.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// POST add product to favorites
// POST /api/favorites/add
router.post('/add', auth, async (req, res) => {
    try {
        const { productId } = req.body;
        const user = await User.findById(req.user.id);

        if (!user.favorites.includes(productId)) {
            user.favorites.push(productId);
            await user.save();
        }

        const populatedUser = await User.findById(req.user.id).populate('favorites');
        res.json({ message: 'Added to favorites', favorites: populatedUser.favorites });
    } catch (error) {
        console.error("Add Favorite Error:", error.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE remove product from favorites
// DELETE /api/favorites/remove/:productId
router.delete('/remove/:productId', auth, async (req, res) => {
    try {
        const { productId } = req.params;
        const user = await User.findById(req.user.id);

        user.favorites = user.favorites.filter(id => id.toString() !== productId);
        await user.save();

        const populatedUser = await User.findById(req.user.id).populate('favorites');
        res.json({ message: 'Removed from favorites', favorites: populatedUser.favorites });
    } catch (error) {
        console.error("Remove Favorite Error:", error.message);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
