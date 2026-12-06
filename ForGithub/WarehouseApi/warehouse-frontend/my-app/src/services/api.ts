import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://localhost:56581/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

api.interceptors.response.use(
  response => response,
  error => {
    if (error.code === 'ERR_NETWORK') {
      return Promise.reject(new Error('Не вдалося з’єднатися з API. Перевірте, чи запущений бекенд та чи налаштований CORS.'));
    }
    return Promise.reject(error);
  }
);
