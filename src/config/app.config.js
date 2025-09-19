// API Configuration
const API_CONFIG = {
  // Base URL for Django backend (update this when backend is ready)
  BASE_URL: process.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  
  // API Version
  VERSION: 'v1',
  
  // Timeout for requests (in milliseconds)
  TIMEOUT: 10000,
  
  // Default headers
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};

// Application Configuration
export const APP_CONFIG = {
  // Application name
  APP_NAME: 'NeuroNet',
  
  // Environment
  ENVIRONMENT: process.env.NODE_ENV || 'development',
  
  // API Configuration
  API: API_CONFIG,
  
  // Feature flags
  FEATURES: {
    // Enable/disable features based on environment
    ENABLE_ANALYTICS: process.env.NODE_ENV === 'production',
    ENABLE_DEBUG: process.env.NODE_ENV === 'development',
  },
  
  // Routes
  ROUTES: {
    HOME: '/',
    DASHBOARD: '/dashboard',
    AI_COMPANION: '/ai-companion',
    LOGIN: '/login',
    PROFILE: '/profile',
  },
};

export default APP_CONFIG;
