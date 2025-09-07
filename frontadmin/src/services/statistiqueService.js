// Récupérer les statistiques hebdomadaires (présences, absences, retards par jour)
export async function getWeeklyStats() {
  const response = await api.get('/api/statistiques/weekly');
  return response.data;
}
import api from './api';

// Récupérer les statistiques globales
export async function getGlobalStats() {
  const response = await api.get('/api/statistiques/global');
  return response.data;
}

// Récupérer toutes les absences (pour le tableau)
export async function getAllAbsences() {
  const response = await api.get('/api/absences');
  return response.data;
}
