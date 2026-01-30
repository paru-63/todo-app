import axios from 'axios';

const API_URL = '/api';

// Board API
export const boardAPI = {
  getAll: () => axios.get(`${API_URL}/boards`),
  getOne: (id) => axios.get(`${API_URL}/boards/${id}`),
  create: (data) => axios.post(`${API_URL}/boards`, data),
  update: (id, data) => axios.put(`${API_URL}/boards/${id}`, data),
  delete: (id) => axios.delete(`${API_URL}/boards/${id}`)
};

// Todo API
export const todoAPI = {
  getAll: (boardId) => axios.get(`${API_URL}/todos?boardId=${boardId}`),
  getOne: (id) => axios.get(`${API_URL}/todos/${id}`),
  create: (data) => axios.post(`${API_URL}/todos`, data),
  update: (id, data) => axios.put(`${API_URL}/todos/${id}`, data),
  delete: (id) => axios.delete(`${API_URL}/todos/${id}`)
};

// Auth API
export const authAPI = {
  register: (data) => axios.post(`${API_URL}/auth/register`, data),
  login: (data) => axios.post(`${API_URL}/auth/login`, data),
  getMe: () => axios.get(`${API_URL}/auth/me`)
};
