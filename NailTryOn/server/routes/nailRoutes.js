const express = require('express');
const router = express.Router();

// Placeholder handlers
// Mock Data
const MOCK_NAILS = [
    {
        _id: '1',
        name: 'Midnight Aura',
        category: 'Gel',
        price: 29.99,
        imageUrl: 'https://images.unsplash.com/photo-1632516643720-e7f5d7d6ecc9?q=80&w=800&auto=format&fit=crop',
        description: 'Deep purple gel nails with a mystical aura finish.'
    },
    {
        _id: '2',
        name: 'Cotton Candy Skies',
        category: 'Press-on',
        price: 24.99,
        imageUrl: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop',
        description: 'Soft pink and blue gradient press-on nails.'
    },
    {
        _id: '3',
        name: 'Golden Hour',
        category: 'Gel',
        price: 34.99,
        imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop',
        description: 'Shimmering gold accents on a nude base.'
    },
    {
        _id: '4',
        name: 'Classic Ruby',
        category: 'Acrylic',
        price: 39.99,
        imageUrl: 'https://images.unsplash.com/photo-1596919293427-4c480536c61f?q=80&w=800&auto=format&fit=crop',
        description: 'Timeless red acrylics for a bold look.'
    }
];

router.get('/', (req, res) => res.json(MOCK_NAILS));
router.get('/:id', (req, res) => {
    const nail = MOCK_NAILS.find(n => n._id === req.params.id);
    if (nail) res.json(nail);
    else res.status(404).json({ message: 'Product not found' });
});

module.exports = router;
