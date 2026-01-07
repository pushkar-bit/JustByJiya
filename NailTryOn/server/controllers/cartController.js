const Cart = require('../models/Cart');
const Nail = require('../models/Nail');

// GET /api/cart/me
exports.getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user.id });
        if (!cart) {
            cart = new Cart({ userId: req.user.id, items: [] });
            await cart.save();
        }
        res.json(cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// POST /api/cart/add
exports.addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        const nail = await Nail.findById(productId);
        if (!nail) return res.status(404).json({ message: 'Product not found' });

        let cart = await Cart.findOne({ userId: req.user.id });
        if (!cart) {
            cart = new Cart({ userId: req.user.id, items: [] });
        }

        const itemIndex = cart.items.findIndex(p => p.productId.toString() === productId);

        if (itemIndex > -1) {
            cart.items[itemIndex].quantity += (quantity || 1);
        } else {
            cart.items.push({
                productId,
                title: nail.name,
                price: nail.price,
                quantity: quantity || 1,
                imageURL: nail.imageUrl
            });
        }

        // Recalculate total
        cart.total = cart.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

        await cart.save();
        res.json(cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// PATCH /api/cart/update
exports.updateQuantity = async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        let cart = await Cart.findOne({ userId: req.user.id });
        if (!cart) return res.status(404).json({ message: 'Cart not found' });

        const itemIndex = cart.items.findIndex(p => p.productId.toString() === productId);
        if (itemIndex === -1) return res.status(404).json({ message: 'Item not in cart' });

        cart.items[itemIndex].quantity = quantity;

        // Recalculate total
        cart.total = cart.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

        await cart.save();
        res.json(cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// DELETE /api/cart/remove/:productId
exports.removeFromCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user.id });
        if (!cart) return res.status(404).json({ message: 'Cart not found' });

        cart.items = cart.items.filter(item => item.productId.toString() !== req.params.productId);

        // Recalculate total
        cart.total = cart.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

        await cart.save();
        res.json(cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// DELETE /api/cart/clear
exports.clearCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user.id });
        if (cart) {
            cart.items = [];
            cart.total = 0;
            await cart.save();
        }
        res.json({ message: 'Cart cleared' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
