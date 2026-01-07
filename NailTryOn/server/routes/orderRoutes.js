const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

router.use(protect); // All order routes require login

router.get('/history', orderController.getUserOrders);
router.post('/create', orderController.createOrder);

// Admin only routes
router.get('/all', admin, orderController.getAllOrders);
router.patch('/status/:id', admin, orderController.updateOrderStatus);

module.exports = router;
