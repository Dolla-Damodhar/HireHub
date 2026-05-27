import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5002/api';

export const hirehubAPI = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

hirehubAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('hirehub_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

hirehubAPI.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
);
