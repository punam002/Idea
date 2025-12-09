import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // Changed from 5000 to 3000 (Backend running on 3000)
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => {
    console.log('✅ Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('❌ Error:', error.response?.status, error.message);
    
    if (error.response?.status === 401) {
      console.log('🔒 Unauthorized - Redirecting to login');
      localStorage.clear();
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

export default api;
