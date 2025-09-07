<template>
  <div class="main-content">
    <AppSidebar />
    <div class="content-area">
      <div class="page-header">
        <h1 class="page-title">Gestion des Filières</h1>
        <p class="page-description">Gérez les filières et les spécialités</p>
      </div>

      <div class="content-card">
        <div class="card-header">
          <h2 class="card-title">Liste Filières</h2>
          <div class="header-actions">
            <div class="search-box">
              <input type="text" placeholder="Recherche" class="search-input" />
              <button class="search-btn">
                <Icon name="magnifying-glass" :size="16" />
              </button>
            </div>
            <button class="filter-btn" title="Filtrer">
              <Icon name="filter" :size="16" />
            </button>
            <router-link
              to="/filieres/create"
              class="btn-primary"
              style="
                display: flex;
                align-items: center;
                gap: 0.5rem;
                text-decoration: none;
              "
            >
              <span>Ajouter une filière</span>
            </router-link>
          </div>
        </div>

        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="filiere in filieresList" :key="filiere.id">
                <td>{{ filiere.id }}</td>
                <td>{{ filiere.nom }}</td>
                <td class="actions-cell">
                  <router-link
                    :to="`/filieres/${filiere.id}/edit`"
                    class="action-btn edit-btn"
                    title="Modifier"
                  >
                    <Icon name="edit" :size="16" />
                  </router-link>
                  <button
                    class="action-btn delete-btn"
                    title="Supprimer"
                    @click="showDeleteConfirmation(filiere)"
                  >
                    <Icon name="trash" :size="16" />
                  </button>
                </td>
              </tr>
              <tr v-if="filieresList.length === 0">
                <td colspan="3" class="no-data">
                  <div class="no-data-content">
                    <Icon name="warning" :size="32" color="#999" />
                    <p>Aucune filière disponible</p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Modal de confirmation de suppression -->
      <div v-if="showDeleteModal" class="modal-overlay" @click="cancelDelete">
        <div class="delete-modal" @click.stop>
          <div class="modal-header">
            <h3>Confirmer la suppression</h3>
            <button class="close-btn" @click="cancelDelete">
              <Icon name="circle-with-cross" :size="20" />
            </button>
          </div>
          <div class="modal-body">
            <div class="warning-icon">
              <Icon name="warning" :size="48" color="var(--orange)" />
            </div>
            <p class="warning-text">
              Êtes-vous sûr de vouloir supprimer la filière
              <strong>"{{ filiereToDelete?.nom }}"</strong> ?
            </p>
            <p class="warning-subtext">
              Cette action est irréversible et supprimera définitivement toutes
              les données associées à cette filière.
            </p>
          </div>
          <div class="modal-actions">
            <button @click="cancelDelete" class="btn btn-outline-secondary">
              Annuler
            </button>
            <button
              @click="confirmDelete"
              class="btn btn-outline-danger"
              :disabled="isDeleting"
            >
              {{ isDeleting ? 'Suppression...' : 'Supprimer' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import Icon from '@/components/ui/Icon.vue';
import { getAllFilieres } from '@/services/filiereService';

const filieresList = ref([]);

onMounted(async () => {
  try {
    const filieres = await getAllFilieres();
    console.log('Filières reçues:', filieres);
    filieresList.value = filieres;
  } catch (e) {
    console.error('Erreur chargement filières:', e);
  }
});

const showDeleteModal = ref(false);
const filiereToDelete = ref(null);
const isDeleting = ref(false);

const showDeleteConfirmation = (filiere) => {
  filiereToDelete.value = filiere;
  showDeleteModal.value = true;
};
const cancelDelete = () => {
  showDeleteModal.value = false;
  filiereToDelete.value = null;
  isDeleting.value = false;
};
const confirmDelete = async () => {
  if (!filiereToDelete.value) return;
  isDeleting.value = true;
  try {
    // Simulation d'appel API avec délai
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // Suppression locale
    filieresList.value = filieresList.value.filter(
      (f) => f.id !== filiereToDelete.value.id
    );
    cancelDelete();
    // TODO: Afficher une notification de succès
    console.log('Filière supprimée avec succès');
  } catch (error) {
    isDeleting.value = false;
    // TODO: Afficher une notification d'erreur
  }
};
</script>

<style scoped>
.main-content {
  display: flex;
  min-height: 100vh;
  background-color: #f8f9fa;
  font-family: 'Montserrat', sans-serif;
}

.content-area {
  flex: 1;
  margin-left: 250px;
  padding: 2rem;
}

.page-header {
  margin-bottom: 2rem;
}

.page-title {
  color: var(--dark-blue);
  font-size: 2rem;
  font-weight: 700;
  margin: 0 0 0.5rem 0;
}

.page-description {
  color: #666;
  font-size: 1rem;
  margin: 0;
}

.content-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
}

.header-actions {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.search-box {
  display: flex;
  align-items: center;
  background: #f8f9fa;
  border-radius: 8px;
  padding: 0.5rem;
}

.search-input {
  border: none;
  background: transparent;
  padding: 0.5rem;
  font-family: 'Montserrat', sans-serif;
  outline: none;
  width: 200px;
}

.search-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
}

.filter-btn {
  background: #f8f9fa;
  border: none;
  padding: 0.5rem;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.filter-btn:hover {
  background-color: #e9ecef;
}

.card-title {
  color: var(--dark-blue);
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
}

.btn-primary {
  background-color: var(--orange);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.btn-primary:hover {
  background-color: #e68616;
}

.table-container {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

.data-table th {
  background-color: #f8f9fa;
  color: var(--dark-blue);
  font-weight: 600;
  padding: 1rem;
  text-align: left;
  border-bottom: 2px solid #eee;
}

.data-table td {
  padding: 1rem;
  border-bottom: 1px solid #eee;
  color: #333;
}

.data-table tr:hover {
  background-color: #f8f9fa;
}

.actions-cell {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}

.action-btn {
  background: none;
  border: none;
  padding: 0.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1.2rem;
  transition: background-color 0.3s ease;
}

.action-btn:hover {
  background-color: #f8f9fa;
}

.edit-btn:hover {
  background-color: #e8f5e8;
}

.delete-btn:hover {
  background-color: #ffe8e8;
}

/* Mobile responsive */
@media (max-width: 1024px) {
  .content-area {
    margin-left: 0;
    padding: 1rem;
  }

  .card-header {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }

  .data-table {
    font-size: 0.875rem;
  }

  .actions-cell {
    flex-direction: column;
  }
}

/* Modal styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.delete-modal {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 100%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
}

.modal-body {
  margin-bottom: 1.5rem;
}

.warning-icon {
  display: flex;
  justify-content: center;
  margin-bottom: 1rem;
}

.warning-text {
  font-size: 1.125rem;
  font-weight: 500;
  margin: 0 0 0.5rem 0;
}

.warning-subtext {
  font-size: 0.875rem;
  color: #666;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}
</style>
