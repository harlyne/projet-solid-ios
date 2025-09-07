import api from './api';

// Récupérer toutes les filières
export async function getAllFilieres() {
  const response = await api.get('/api/filieres');
  return response.data;
}

export const createFiliere = async (data) => {
  return api.post('/api/filieres', data);
};

export const getFiliereById = async (id) => {
  return api.get(`/api/filieres/${id}`);
};

export const updateFiliere = async (id, data) => {
  return api.put(`/api/filieres/${id}`, data);
};
