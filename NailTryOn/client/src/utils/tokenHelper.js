import { jwtDecode } from 'jwt-decode';

export const getToken = () => localStorage.getItem('auth_token');

export const setToken = (token) => localStorage.setItem('auth_token', token);

export const removeToken = () => localStorage.removeItem('auth_token');

export const decodeToken = (token) => {
    try {
        return jwtDecode(token);
    } catch (error) {
        return null;
    }
};

export const setUserData = (userData) => {
    localStorage.setItem('auth_user_data', JSON.stringify(userData));
};

export const getUserData = () => {
    const data = localStorage.getItem('auth_user_data');
    return data ? JSON.parse(data) : null;
};

export const removeUserData = () => localStorage.removeItem('auth_user_data');
