import { request } from './client';
export const authApi = {
  me: () => request('/auth/me'),
  login: (body) => request('/auth/login', { method: 'POST', body }),
  register: (body) => request('/auth/register', { method: 'POST', body }),
  logout: () => request('/auth/logout', { method: 'POST' }),
};
export const transactionApi = {
  list: (query) => request(`/transactions?${new URLSearchParams(query)}`),
  summary: () => request('/analytics/summary'),
  save: (body, id) => request(id ? `/transactions/${id}` : '/transactions', { method: id ? 'PATCH' : 'POST', body }),
  remove: (id) => request(`/transactions/${id}`, { method: 'DELETE' }),
};
export const categoryApi = {
  list: () => request('/categories'),
  create: (body) => request('/categories', { method: 'POST', body }),
  remove: (id) => request(`/categories/${id}`, { method: 'DELETE' }),
};
