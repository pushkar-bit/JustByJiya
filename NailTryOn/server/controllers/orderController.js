const Order = require('../models/Order');
const Cart = require('../models/Cart');

// GET all orders for a specific user
exports.getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        console.error('Get Orders Error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

// POST create 1 order and clear cart
exports.createOrder = async (req, res) => {
    try {
        const { items, totalAmount, shippingAddress } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'Cannot place an empty order' });
        }

        const newOrder = new Order({
            user: req.user.id,
            items: items.map(item => ({
                productId: item.productId,
                title: item.title,
                price: item.price,
                quantity: item.quantity,
                imageURL: item.imageURL
            })),
            totalAmount,
            shippingAddress,
            status: 'Processing',
            orderDate: new Date()
        });

        const order = await newOrder.save();

        // Clear user's cart after successful order
        let cart = await Cart.findOne({ userId: req.user.id });
        if (cart) {
            cart.items = [];
            cart.total = 0;
            await cart.save();
        }

        res.status(201).json({
            message: 'Order placed successfully! 💅✨',
            order
        });
    } catch (err) {
        console.error('Create Order Error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

// GET all orders (Admin only)
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate('user', 'email displayName').sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        console.error('Get All Orders Error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

// PUT update order status
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        let order = await Order.findById(req.params.id);

        if (!order) return res.status(404).json({ message: 'Order not found' });

        order.status = status;
        await order.save();
        res.json(order);
    } catch (err) {
        console.error('Update Order Status Error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};
