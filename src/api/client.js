import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const API_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

// Auto-logout on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Auth ──
export const authAPI = {
  register: (email, password) => api.post('/auth/register', { email, password }),
  login: (email, password) => api.post('/auth/login', { email, password }),
  adminLogin: (email, password) => api.post('/auth/admin/login', { email, password }),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  changePassword: (currentPassword, newPassword) => api.post('/auth/password', { currentPassword, newPassword }),
};

// ── Workflows ──
export const workflowsAPI = {
  list: () => api.get('/workflows'),
  get: (id) => api.get(`/workflows/${id}`),
  create: (name, platform, flowJson = null) => api.post('/workflows', { name, platform, ...(flowJson ? { flowJson } : {}) }),
  update: (id, data) => api.put(`/workflows/${id}`, data),
  delete: (id) => api.delete(`/workflows/${id}`),
  export: (id) => api.get(`/workflows/${id}/export`),
};

// ── Workbench ──
export const workbenchAPI = {
  start: (workflowId) => api.post('/workbench/start', { workflowId }),
  stop: (sessionId) => api.post('/workbench/stop', { sessionId }),
  status: (sessionId) => api.get(`/workbench/status/${sessionId}`),
  messages: (sessionId) => api.get(`/workbench/messages/${sessionId}`),
  logs: (sessionId) => api.get(`/workbench/logs/${sessionId}`),
  variables: (sessionId) => api.get(`/workbench/variables/${sessionId}`),
  active: (workflowId) => api.get('/workbench/active', { params: { workflowId } }),
};

// ── Settings ──
export const settingsAPI = {
  getCredentials: () => api.get('/settings/credentials'),
  saveCredential: (platform, token, label) =>
    api.post('/settings/credentials', { platform, token, label }),
  deleteCredential: (platform) => api.delete(`/settings/credentials/${platform}`),
};

// ── Logs ──
export const logsAPI = {
  get: (sessionId, page = 1, limit = 50) =>
    api.get(`/logs/${sessionId}?page=${page}&limit=${limit}`),
  timeline: (sessionId) => api.get(`/logs/${sessionId}/timeline`),
};

// ── Admin ──
export const adminAPI = {
  stats: () => api.get('/admin/stats'),
  users: () => api.get('/admin/users'),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  sessions: () => api.get('/admin/sessions'),
  stopSession: (id) => api.post(`/admin/sessions/${id}/stop`),
  databaseTables: () => api.get('/admin/database/tables'),
  databaseTableData: (table, page = 1, limit = 50) => api.get(`/admin/database/${table}?page=${page}&limit=${limit}`),
  settings: () => api.get('/admin/settings'),
  updateSettings: (data) => api.put('/admin/settings', data),
};

export default api;
