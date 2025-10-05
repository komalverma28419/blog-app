import axios from 'axios';
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // Gets the base URL from your .env file
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;