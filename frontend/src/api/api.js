import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const patientAPI = {
  createPatient: (patientData) => api.post('/patients', patientData),
  getPatient: (patientId) => api.get(`/patients/${patientId}`),
  getPatients: () => api.get('/patients'),
};

export const predictionAPI = {
  predictRisk: (patientId) => api.post(`/predict/${patientId}`),
  getPredictionHistory: (patientId) => api.get(`/predictions/${patientId}`),
};

export default api;