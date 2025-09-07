import api from './api';

// Récupérer tous les administrateurs
export async function getAllAdmins() {
  const response = await api.get('/api/admins');
  return response.data;
}

// Créer un administrateur
export async function createAdmin(adminData) {
  const response = await api.post('/api/admins', adminData);
  return response.data;
}

// Récupérer un admin par ID
export async function getAdminById(id) {
  const response = await api.get(`/api/admins/${id}`);
  return response.data;
}

// Mettre à jour un admin
export async function updateAdmin(id, adminData) {
  const response = await api.put(`/api/admins/${id}`, adminData);
  return response.data;
}

// Supprimer un admin
export async function deleteAdmin(id) {
  const response = await api.delete(`/api/admins/${id}`);
  return response.data;
}

// Rechercher des administrateurs
export async function searchAdmins(params) {
  const response = await api.get('/api/admins/search', { params });
  return response.data;
}
