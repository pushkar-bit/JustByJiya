export const getCart = () => {
    const cart = localStorage.getItem('nail_cart');
    return cart ? JSON.parse(cart) : [];
};

export const setCart = (cart) => {
    localStorage.setItem('nail_cart', JSON.stringify(cart));
};

export const calculateTotal = (cart) => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
};

export const calculateItemTotal = (item) => {
    return item.price * item.quantity;
};
