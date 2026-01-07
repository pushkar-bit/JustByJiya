import axios from 'axios';

const API_URL = '/api/orders';

export const orderService = {
    /**
     * Fetch all orders for the current user
     * @param {string} token - Firebase ID token
     */
    getUserOrders: async (token) => {
        try {
            const res = await axios.get(API_URL, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return res.data;
        } catch (err) {
            console.error('Fetch Orders API Error:', err);
            throw err;
        }
    },

    /**
     * Create a new order
     * @param {Object} orderData - { items, totalAmount, shippingAddress }
     * @param {string} token - Firebase ID token
     */
    createOrder: async (orderData, token) => {
        try {
            const res = await axios.post(API_URL, orderData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return res.data;
        } catch (err) {
            console.error('Create Order API Error:', err);
            throw err;
        }
    }
};
