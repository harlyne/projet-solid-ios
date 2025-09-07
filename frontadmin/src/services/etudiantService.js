import api from './api';

// Récupérer tous les étudiants
export async function getAllEtudiants() {
  const response = await api.get('/api/etudiants');
  return response.data;
}
