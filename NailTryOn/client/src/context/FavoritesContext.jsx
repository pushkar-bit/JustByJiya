import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';
import Swal from 'sweetalert2';

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [loadingIds, setLoadingIds] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const { user, logout } = useAuth();

  const API_URL = '/api/favorites';

  // Helper to get local favorites
  const getLocalFavorites = () => {
    const saved = localStorage.getItem('just_favorites');
    return saved ? JSON.parse(saved) : [];
  };

  // Helper to save local favorites
  const saveLocalFavorites = (favs) => {
    localStorage.setItem('just_favorites', JSON.stringify(favs));
    setFavorites(favs);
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

  const fetchFavorites = useCallback(async () => {
    const config = await getAuthConfig();
    if (!config) {
      setFavorites(getLocalFavorites());
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get(API_URL, config);
      setFavorites(res.data);
    } catch (err) {
      if (err.response?.status === 401) logout();
      console.error('Fetch Favorites Error:', err);
    } finally {
      setLoading(false);
    }
  }, [getAuthConfig, logout]);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  const toggleFavorite = async (product) => {
    const productId = product._id || product.id;

    if (!user) {
      const local = getLocalFavorites();
      const isFavorited = local.some(fav => (fav._id || fav.id) === productId);
      
      let nextFavs;
      if (isFavorited) {
        nextFavs = local.filter(fav => (fav._id || fav.id) !== productId);
      } else {
        nextFavs = [...local, product];
      }
      
      saveLocalFavorites(nextFavs);
      Swal.fire({
        icon: isFavorited ? 'info' : 'success',
        title: isFavorited ? 'Removed' : 'Saved',
        text: isFavorited ? 'Removed from favorites 💔' : 'Added to favorites 💖',
        timer: 1000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
      return;
    }

    const isFavorited = favorites.some(fav => (fav._id || fav.id) === productId);
    
    // Add to loading state
    setLoadingIds(prev => new Set(prev).add(productId));

    const config = await getAuthConfig();
    try {
      if (isFavorited) {
        await axios.delete(`${API_URL}/remove/${productId}`, config);
        setFavorites(prev => prev.filter(fav => (fav._id || fav.id) !== productId));
        Swal.fire({
          icon: 'info',
          title: 'Removed',
          text: 'Removed from favorites 💔',
          timer: 1000,
          showConfirmButton: false,
          toast: true,
          position: 'top-end'
        });
      } else {
        await axios.post(`${API_URL}/add`, { productId }, config);
        await fetchFavorites();
        Swal.fire({
          icon: 'success',
          title: 'Saved',
          text: 'Added to favorites 💖',
          timer: 1000,
          showConfirmButton: false,
          toast: true,
          position: 'top-end'
        });
      }
    } catch (err) {
      if (err.response?.status === 401) logout();
      console.error('Toggle Favorite Error:', err);
    } finally {
      setLoadingIds(prev => {
        const next = new Set(prev);
        next.delete(productId);
        return next;
      });
    }
  };

  const isProductFavorite = (productId) => {
    return favorites.some(fav => (fav._id || fav.id) === productId);
  };

  const favoritesCount = favorites.length;

  return (
    <FavoritesContext.Provider value={{ 
      favorites, 
      loading, 
      loadingIds,
      favoritesCount,
      toggleFavorite, 
      isProductFavorite,
      fetchFavorites 
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
