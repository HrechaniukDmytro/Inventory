import axios from 'axios';

export const API_BASE_URL = 'http://localhost:3000'; 

export const getInventory = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/inventory`);
    return response.data;
  } catch (error) {
    console.error('Error fetching inventory:', error);
    throw error;
  }
};

export const getInventoryById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/inventory/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching inventory item:', error);
    throw error;
  }
};

export const createInventory = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/register`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error creating inventory:', error);
    throw error;
  }
};

export const updateInventory = async (id, data) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/inventory/${id}`, data);
    return response.data;
  } catch (error) {
    console.error('Error updating inventory:', error);
    throw error;
  }
};

export const updateInventoryPhoto = async (id, photo) => {
  try {
    const formData = new FormData();
    formData.append('photo', photo);
    const response = await axios.put(`${API_BASE_URL}/inventory/${id}/photo`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error updating photo:', error);
    throw error;
  }
};

export const deleteInventory = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/inventory/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting inventory:', error);
    throw error;
  }
};