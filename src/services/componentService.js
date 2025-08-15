// src/services/componentService.js
import { API_BASE_URL, handleResponse } from './api.js';

export const componentService = {
  getAll: async () => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE_URL}/components`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await handleResponse(response);
  },

  getById: async (id) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE_URL}/components/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await handleResponse(response);
  },

  create: async (component) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE_URL}/components`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        id_pago: component.id_pago,
        name: component.name,
        id_inventory: component.id_inventory,
      }),
    });
    return await handleResponse(response);
  },

  update: async (id, component) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE_URL}/components/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        id_pago: component.id_pago,
        name: component.name,
        id_inventory: component.id_inventory,
      }),
    });
    return await handleResponse(response);
  },

  deactivate: async (id) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE_URL}/components/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await handleResponse(response);
  },
};



