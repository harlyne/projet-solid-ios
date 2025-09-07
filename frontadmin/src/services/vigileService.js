import api from './api';

// Recherche des vigiles avec paramètres (nom, prenom, matricule)
export async function searchVigiles(params) {
  const response = await api.get('/api/vigiles/search', { params });
  return response.data;
}
// Créer un vigile
export async function createVigile(vigile) {
  const response = await api.post('/api/vigiles', vigile);
  return response.data;
}
// Récupérer tous les vigiles
export async function getAllVigiles() {
  const response = await api.get('/api/vigiles');
  return response.data;
}
// Récupérer un vigile par ID
export async function getVigileById(id) {
  const response = await api.get(`/api/vigiles/${id}`);
  return response.data;
}
// Mettre à jour un vigile
export async function updateVigile(id, data) {
  const response = await api.put(`/api/vigiles/${id}`, data);
  return response.data;
}
