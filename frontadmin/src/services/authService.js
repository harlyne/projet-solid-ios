import api from './api';

// Fonction de connexion
export async function login(email, password) {
  try {
    const response = await api.post('/api/auth/login', { email, password });
    console.log('🔧 authService response.data:', response.data);
    return response.data; // Retourner l'objet complet avec token et user
  } catch (error) {
    // Gestion d'erreur simple
    throw error.response?.data?.message || 'Erreur de connexion';
  }
}
