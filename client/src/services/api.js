import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers['x-auth-token'] = token;
  }
  return config;
});

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getUser: () => api.get('/auth/user'),
  verifyEmail: (token) => api.get(`/auth/verify/${token}`),
  resendVerification: (email) => api.post('/auth/resend-verification', { email }),
};

export const menuService = {
  getMenu: (params) => api.get('/menu', { params }),
  getAllMenu: () => api.get('/menu/all'),
  getCategories: () => api.get('/menu/categories'),
  createItem: (data) => api.post('/menu', data),
  updateItem: (id, data) => api.put(`/menu/${id}`, data),
  deleteItem: (id) => api.delete(`/menu/${id}`),
};

export const orderService = {
  createOrder: (data) => api.post('/orders', data),
  getUserOrders: () => api.get('/orders/user'),
  getAllOrders: (date) => api.get('/orders/all', { params: { date } }),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
  getStats: () => api.get('/orders/stats'),
};

export const feedbackService = {
  createFeedback: (data) => api.post('/feedback', data),
  getUserFeedback: () => api.get('/feedback/user'),
  getAllFeedback: () => api.get('/feedback/all'),
};

export default api;
