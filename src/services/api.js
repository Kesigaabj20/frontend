import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const analyzeCode = async (data) => {
  try {
    const response = await api.post('/analysis/analyze', data);
    return response.data;
  } catch (error) {
    console.error('Analysis API error:', error);
    throw error;
  }
};

export const getSupportedLanguages = async () => {
  try {
    const response = await api.get('/analysis/languages');
    return response.data;
  } catch (error) {
    console.error('Languages API error:', error);
    throw error;
  }
};

export const healthCheck = async () => {
  try {
    const response = await api.get('/analysis/health');
    return response.data;
  } catch (error) {
    console.error('Health check error:', error);
    throw error;
  }
};

export default api;
