import axios from 'axios';
import { APP_CONFIG } from '../config/app.config';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: APP_CONFIG.API.BASE_URL,
  timeout: APP_CONFIG.API.TIMEOUT,
  headers: APP_CONFIG.API.HEADERS,
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log request in development
    if (APP_CONFIG.FEATURES.ENABLE_DEBUG) {
      console.log('API Request:', {
        method: config.method,
        url: config.url,
        data: config.data,
      });
    }
    
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    // Log response in development
    if (APP_CONFIG.FEATURES.ENABLE_DEBUG) {
      console.log('API Response:', {
        status: response.status,
        data: response.data,
      });
    }
    
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          // Handle unauthorized access
          localStorage.removeItem('authToken');
          window.location.href = '/login';
          break;
        case 403:
          console.error('Access forbidden');
          break;
        case 404:
          console.error('Resource not found');
          break;
        case 500:
          console.error('Server error');
          break;
        default:
          console.error('API Error:', data?.message || 'Unknown error');
      }
    } else if (error.request) {
      console.error('Network error:', error.message);
    } else {
      console.error('Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// API Service methods
export const apiService = {
  // Generic GET request
  get: (url, config = {}) => apiClient.get(url, config),
  
  // Generic POST request
  post: (url, data = {}, config = {}) => apiClient.post(url, data, config),
  
  // Generic PUT request
  put: (url, data = {}, config = {}) => apiClient.put(url, data, config),
  
  // Generic PATCH request
  patch: (url, data = {}, config = {}) => apiClient.patch(url, data, config),
  
  // Generic DELETE request
  delete: (url, config = {}) => apiClient.delete(url, config),
};

// Specific API endpoints (to be expanded when backend is ready)
export const neuralNetworkAPI = {
  // Get all models
  getModels: () => apiService.get('/models/'),
  
  // Get specific model
  getModel: (id) => apiService.get(`/models/${id}/`),
  
  // Create new model
  createModel: (data) => apiService.post('/models/', data),
  
  // Update model
  updateModel: (id, data) => apiService.put(`/models/${id}/`, data),
  
  // Delete model
  deleteModel: (id) => apiService.delete(`/models/${id}/`),
  
  // Train model
  trainModel: (id, data) => apiService.post(`/models/${id}/train/`, data),
  
  // Get model predictions
  predict: (id, data) => apiService.post(`/models/${id}/predict/`, data),
};

export const contactAPI = {
  // Submit contact form
  submitContact: (data) => apiService.post('/contact/', data),
  
  // Subscribe to newsletter
  subscribe: (email) => apiService.post('/newsletter/subscribe/', { email }),
};

export default apiService;
