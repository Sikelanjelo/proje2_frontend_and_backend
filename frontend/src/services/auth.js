import apiClient from './api';

export const authService = {
  // Register new user
  async register(userData) {
    try {
      const response = await apiClient.post('/auth/register', userData);
      const { access_token, user } = response.data;
      
      // Store token and user data
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { success: true, user, token: access_token };
    } catch (error) {
      const message = error.response?.data?.detail || 'Registration failed';
      return { success: false, error: message };
    }
  },

  // Login user
  async login(credentials) {
    try {
      const response = await apiClient.post('/auth/login', credentials);
      const { access_token, user } = response.data;
      
      // Store token and user data
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { success: true, user, token: access_token };
    } catch (error) {
      const message = error.response?.data?.detail || 'Login failed';
      return { success: false, error: message };
    }
  },

  // Logout user
  async logout() {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.warn('Logout request failed:', error);
    } finally {
      // Clear local storage regardless of API response
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
    }
    
    return { success: true };
  },

  // Get current user profile
  async getCurrentUser() {
    try {
      const response = await apiClient.get('/auth/me');
      return { success: true, user: response.data };
    } catch (error) {
      const message = error.response?.data?.detail || 'Failed to get user profile';
      return { success: false, error: message };
    }
  },

  // Update user profile
  async updateProfile(profileData) {
    try {
      const response = await apiClient.put('/auth/me', profileData);
      
      // Update stored user data
      localStorage.setItem('user', JSON.stringify(response.data));
      
      return { success: true, user: response.data };
    } catch (error) {
      const message = error.response?.data?.detail || 'Profile update failed';
      return { success: false, error: message };
    }
  },

  // Verify email
  async verifyEmail() {
    try {
      await apiClient.post('/auth/verify-email');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.detail || 'Email verification failed';
      return { success: false, error: message };
    }
  },

  // Verify phone
  async verifyPhone() {
    try {
      await apiClient.post('/auth/verify-phone');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.detail || 'Phone verification failed';
      return { success: false, error: message };
    }
  },

  // Check if user is authenticated
  isAuthenticated() {
    const token = localStorage.getItem('access_token');
    const user = localStorage.getItem('user');
    return !!(token && user);
  },

  // Get stored user data
  getStoredUser() {
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  },

  // Get stored token
  getStoredToken() {
    return localStorage.getItem('access_token');
  }
};