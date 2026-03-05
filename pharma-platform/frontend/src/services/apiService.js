import axios from 'axios';

const API_BASE_URL = 'http://localhost:5050/api';

const api = axios.create({
    baseURL: API_BASE_URL,
});

// Add Interceptor for JWT
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const dashboardService = {
    getSummary: () => api.get('/dashboard/summary'),
    getShipments: () => api.get('/shipment/recent'), // Re-routed or handled by dashboard
    getAlerts: () => api.get('/iot/alerts'),
    getOrganizationBatches: () => api.get('/organization/batches'),
};

export const batchService = {
    getJourney: (hash) => api.get(`/batch/journey/${hash}`),
    getTemperatureHistory: (hash) => api.get(`/iot/batch/${hash}/temperature`),
    getAlerts: (hash) => api.get(`/iot/batch/${hash}/alerts`),
};

export default api;
