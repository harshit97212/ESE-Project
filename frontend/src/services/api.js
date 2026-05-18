import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const signup = (userData) => api.post('/auth/signup', userData);
export const login = (userData) => api.post('/auth/login', userData);
export const getMe = () => api.get('/auth/me');

// Employee APIs
export const addEmployee = (employeeData) => api.post('/employees', employeeData);
export const getAllEmployees = () => api.get('/employees');
export const searchEmployees = (params) => api.get('/employees/search', { params });
export const getEmployee = (id) => api.get(`/employees/${id}`);
export const updateEmployee = (id, employeeData) => api.put(`/employees/${id}`, employeeData);
export const deleteEmployee = (id) => api.delete(`/employees/${id}`);

// AI APIs
export const getRecommendation = (data) => api.post('/ai/recommend', data);
export const getEmployeeRanking = () => api.post('/ai/ranking');

export default api;
