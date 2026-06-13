// src/services/api.js
import axios from 'axios';

// Vite dev server proxies /api to the backend, so we can use a relative base URL.
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
