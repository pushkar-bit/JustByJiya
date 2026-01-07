import axios from 'axios';
import { getToken } from '../utils/tokenHelper';

const axiosClient = axios.create({
    baseURL: '/api',
});

// Request interceptor to add the token to headers
axiosClient.interceptors.request.use(
    (config) => {
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default axiosClient;
