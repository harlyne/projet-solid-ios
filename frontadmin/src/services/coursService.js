import api from './api';

export async function getAllCours() {
  const response = await api.get('/api/cours');
  return response.data;
}
