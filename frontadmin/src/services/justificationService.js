import api from './api';

export async function getAllJustifications() {
  const response = await api.get('/api/justifications');
  return response.data;
}

// Recherche des justifications avec paramètres (nom, motif, statut, etc.)
export async function searchJustifications(params) {
  const response = await api.get('/api/justifications/search', { params });
  return response.data;
}

// Mettre à jour le statut d'une justification (accepter/refuser)
export async function updateJustification(id, statut) {
  const response = await api.put(`/api/justifications/${id}`, { statut });
  return response.data;
}
