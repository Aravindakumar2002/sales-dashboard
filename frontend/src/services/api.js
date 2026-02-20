import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/dashboard';

const api = axios.create({
    baseURL: API_BASE_URL,
});

export const fetchKPIs = (range) => api.get(`/kpis?range=${range}`);
export const fetchLeadStatus = (range) => api.get(`/lead-status?range=${range}`);
export const fetchSalesTrend = (range) => api.get(`/sales-trend?range=${range}`);

export default api;
