import apiClient from './api';

export const listingsService = {
  // Get all listings with optional filters
  async getListings(params = {}) {
    try {
      const response = await apiClient.get('/listings', { params });
      return { success: true, listings: response.data };
    } catch (error) {
      const message = error.response?.data?.detail || 'Failed to fetch listings';
      return { success: false, error: message, listings: [] };
    }
  },

  // Search listings with specific parameters
  async searchListings(searchParams = {}) {
    try {
      const response = await apiClient.get('/listings/search', { 
        params: searchParams 
      });
      return { success: true, listings: response.data };
    } catch (error) {
      const message = error.response?.data?.detail || 'Search failed';
      return { success: false, error: message, listings: [] };
    }
  },

  // Get specific listing by ID
  async getListing(listingId) {
    try {
      const response = await apiClient.get(`/listings/${listingId}`);
      return { success: true, listing: response.data };
    } catch (error) {
      if (error.response?.status === 404) {
        return { success: false, error: 'Listing not found', listing: null };
      }
      const message = error.response?.data?.detail || 'Failed to fetch listing';
      return { success: false, error: message, listing: null };
    }
  },

  // Create new listing (hosts only)
  async createListing(listingData) {
    try {
      const response = await apiClient.post('/listings', listingData);
      return { success: true, listing: response.data };
    } catch (error) {
      const message = error.response?.data?.detail || 'Failed to create listing';
      return { success: false, error: message };
    }
  },

  // Update existing listing (hosts only)
  async updateListing(listingId, updateData) {
    try {
      const response = await apiClient.put(`/listings/${listingId}`, updateData);
      return { success: true, listing: response.data };
    } catch (error) {
      const message = error.response?.data?.detail || 'Failed to update listing';
      return { success: false, error: message };
    }
  },

  // Delete listing (hosts only)
  async deleteListing(listingId) {
    try {
      await apiClient.delete(`/listings/${listingId}`);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.detail || 'Failed to delete listing';
      return { success: false, error: message };
    }
  },

  // Get listings for specific host
  async getHostListings(hostId) {
    try {
      const response = await apiClient.get('/listings', { 
        params: { host_id: hostId } 
      });
      return { success: true, listings: response.data };
    } catch (error) {
      const message = error.response?.data?.detail || 'Failed to fetch host listings';
      return { success: false, error: message, listings: [] };
    }
  }
};