import axios from 'axios';

const api = axios.create({
  // Pointing to your deployed backend
  baseURL: 'https://demo-w23j.onrender.com/api', 
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;