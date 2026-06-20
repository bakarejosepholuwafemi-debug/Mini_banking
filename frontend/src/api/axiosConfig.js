import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/register/', data),
  login: (data) => api.post('/login/', data),
  logout: () => api.post('/logout/'),
  profile: () => api.get('/profile/'),
  profileUpdate: (data) => api.put('/profile/update/', data),
};

export const bankingAPI = {
  account: () => api.get('/account/'),
  balance: () => api.get('/balance/'),
  deposit: (data) => api.post('/deposit/', data),
  withdraw: (data) => api.post('/withdraw/', data),
  transfer: (data) => api.post('/transfer/', data),
  transactions: () => api.get('/transactions/'),
};

export const loanAPI = {
  apply: (data) => api.post('/loan/apply/', data),
  status: () => api.get('/loan/status/'),
};

export const adminAPI = {
  users: () => api.get('/admin/users/'),
  accounts: () => api.get('/admin/accounts/'),
  transactions: () => api.get('/admin/transactions/'),
};

export default api;
