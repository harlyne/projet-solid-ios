import api from './api';

export async function getAllAbsences() {
  const response = await api.get('/api/absences');
  return response.data;
}

export async function searchAbsences(params) {
  const response = await api.get('/api/absences/search', { params });
  return response.data;
}
