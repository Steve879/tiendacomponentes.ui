// src/services/inventoryService.js
import { API_BASE_URL, handleResponse } from './api.js';

export const inventoryService = {
  getAll: async () => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE_URL}/inventory`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });
    return await handleResponse(response);
  },

  create: async (item) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE_URL}/inventory`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(item),
    });
    return await handleResponse(response);
  },

  update: async (id, item) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE_URL}/inventory/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(item),
    });
    return await handleResponse(response);
  },

  deactivate: async (id) => { // 🔹 Este es el método para eliminar
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE_URL}/inventory/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });
    return await handleResponse(response);
  },
};



