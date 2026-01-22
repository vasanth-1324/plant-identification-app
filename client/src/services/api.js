import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const login = (username, password) => {
  return api.post('/auth/login', { username, password }).then(res => res.data);
};

export const register = (username, password, role) => {
  return api.post('/auth/register', { username, password, role }).then(res => res.data);
};

export const verifyToken = () => {
  return api.get('/auth/verify').then(res => res.data);
};

// Plant APIs
export const getAllPlants = () => {
  return api.get('/plants').then(res => res.data);
};

export const getPlantById = (id) => {
  return api.get(`/plants/${id}`).then(res => res.data);
};

export const searchPlants = (query) => {
  return api.get(`/plants/search/${query}`).then(res => res.data);
};

export const identifyPlant = (features, minConfidence = 0.3) => {
  return api.post('/plants/identify', { features, confidence: minConfidence }).then(res => res.data);
};

// Admin APIs
export const createPlant = (formData) => {
  return api.post('/admin/plants', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  }).then(res => res.data);
};

export const updatePlant = (id, formData) => {
  return api.put(`/admin/plants/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  }).then(res => res.data);
};

export const deletePlant = (id) => {
  return api.delete(`/admin/plants/${id}`).then(res => res.data);
};

export default api;
