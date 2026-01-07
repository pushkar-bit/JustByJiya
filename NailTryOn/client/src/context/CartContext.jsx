import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';
import Swal from 'sweetalert2';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(false);
  const { user, logout } = useAuth();

  const API_URL = '/api/cart';

  // Helper to get local cart from storage
  const getLocalCart = () => {
    const saved = localStorage.getItem('just_cart');
    return saved ? JSON.parse(saved) : { items: [], total: 0 };
  };

  // Helper to save local cart to storage
  const saveLocalCart = (cartData) => {
    localStorage.setItem('just_cart', JSON.stringify(cartData));
    setCart(cartData);
  };

  const getAuthConfig = useCallback(async () => {
    if (!user) return null;
    try {
      const token = await user.getIdToken();
      return {
        headers: { Authorization: `Bearer ${token}` }
      };
    } catch (e) {
      return null;
    }
  }, [user]);

  const fetchCart = useCallback(async () => {
    if (!user) {
      setCart(getLocalCart());
      setLoading(false);
      return;
    }
    
    const config = await getAuthConfig();
    if (!config) return;
    
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/me`, config);
      setCart(res.data);
    } catch (err) {
      if (err.response?.status === 401) logout();
      console.error('Fetch Cart Error:', err);
    } finally {
      setLoading(false);
    }
  }, [user, getAuthConfig, logout]);

  // Sync logic: when user logs in, push local items to DB
  useEffect(() => {
    const syncCart = async () => {
      if (user) {
        const localCart = getLocalCart();
        if (localCart.items.length > 0) {
          const config = await getAuthConfig();
          try {
            for (const item of localCart.items) {
              await axios.post(`${API_URL}/add`, {
                productId: item.productId,
                quantity: item.quantity
              }, config);
            }
            localStorage.removeItem('just_cart');
          } catch (err) {
            console.error("Cart Sync Error:", err);
          }
        }
        fetchCart();
      } else {
        setCart(getLocalCart());
      }
    };
    syncCart();
  }, [user, fetchCart, getAuthConfig]);

  const addToCart = async (product, quantity = 1) => {
    if (!user) {
      const local = getLocalCart();
      const existing = local.items.find(i => i.productId === product._id);
      
      if (existing) {
        existing.quantity += quantity;
      } else {
        local.items.push({
          productId: product._id,
          title: product.name,
          price: product.price,
          quantity: quantity,
          imageURL: product.imageUrl
        });
      }
      
      local.total = local.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      saveLocalCart(local);
      
      Swal.fire({
        icon: 'success',
        title: 'Added to bag 💝',
        text: `${product.name} is waiting for you 💅`,
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
      return;
    }

    const config = await getAuthConfig();
    try {
      const res = await axios.post(`${API_URL}/add`, {
        productId: product._id,
        quantity
      }, config);
      setCart(res.data);
      Swal.fire({
        icon: 'success',
        title: 'Added to bag 💝',
        text: `${product.name} is in your bag ✨`,
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
    } catch (err) {
      if (err.response?.status === 401) logout();
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    
    if (!user) {
      const local = getLocalCart();
      const item = local.items.find(i => i.productId === productId);
      if (item) {
        item.quantity = quantity;
        local.total = local.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        saveLocalCart(local);
      }
      return;
    }

    const config = await getAuthConfig();
    try {
      const res = await axios.patch(`${API_URL}/update`, { productId, quantity }, config);
      setCart(res.data);
      Swal.fire({ icon: 'success', title: 'Cart updated 🛍️', timer: 800, showConfirmButton: false, toast: true, position: 'top-end' });
    } catch (err) {
      if (err.response?.status === 401) logout();
    }
  };

  const removeFromCart = async (productId) => {
    if (!user) {
      const local = getLocalCart();
      local.items = local.items.filter(i => i.productId !== productId);
      local.total = local.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      saveLocalCart(local);
      Swal.fire({ icon: 'info', title: 'Removed', timer: 800, showConfirmButton: false, toast: true, position: 'top-end' });
      return;
    }

    const config = await getAuthConfig();
    try {
      const res = await axios.delete(`${API_URL}/remove/${productId}`, config);
      setCart(res.data);
      Swal.fire({ icon: 'info', title: 'Removed', timer: 800, showConfirmButton: false, toast: true, position: 'top-end' });
    } catch (err) {
      if (err.response?.status === 401) logout();
    }
  };

  const clearCart = async () => {
    if (!user) {
      saveLocalCart({ items: [], total: 0 });
      return;
    }
    const config = await getAuthConfig();
    try {
      await axios.delete(`${API_URL}/clear`, config);
      setCart({ items: [], total: 0 });
    } catch (err) {
      if (err.response?.status === 401) logout();
    }
  };

  const cartCount = cart.items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cart, 
      loading, 
      cartCount, 
      addToCart, 
      updateQuantity, 
      removeFromCart,
      clearCart,
      fetchCart 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
