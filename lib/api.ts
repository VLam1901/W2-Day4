// API configuration
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-production-api.com' 
  : 'http://localhost:5000';

export const API_ENDPOINTS = {
  USERS: `${API_BASE_URL}/api/users`,
  HEALTH: `${API_BASE_URL}/api/health`,
};

// API helper functions
export const api = {
  // Get all users
  getUsers: async () => {
    const response = await fetch(API_ENDPOINTS.USERS);
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    return response.json();
  },

  // Add new user
  addUser: async (userData: {
    name: string;
    email: string;
    phone: string;
    address: string;
  }) => {
    const response = await fetch(API_ENDPOINTS.USERS, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to add user');
    }

    return response.json();
  },

  // Get user by ID
  getUser: async (id: number) => {
    const response = await fetch(`${API_ENDPOINTS.USERS}/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }
    return response.json();
  },

  // Update user
  updateUser: async (id: number, userData: {
    name: string;
    email: string;
    phone: string;
    address: string;
  }) => {
    const response = await fetch(`${API_ENDPOINTS.USERS}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to update user');
    }

    return response.json();
  },

  // Delete user
  deleteUser: async (id: number) => {
    const response = await fetch(`${API_ENDPOINTS.USERS}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to delete user');
    }

    return response.json();
  },

  // Health check
  healthCheck: async () => {
    const response = await fetch(API_ENDPOINTS.HEALTH);
    if (!response.ok) {
      throw new Error('API is not healthy');
    }
    return response.json();
  },
};
