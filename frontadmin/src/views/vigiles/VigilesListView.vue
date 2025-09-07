<template>
  <div class="main-content">
    <AppSidebar />
    <div class="content-area">
      <div class="page-header">
        <h1 class="page-title">Gestion des Vigiles</h1>
        <p class="page-description">Gérez les agents de sécurité et vigiles</p>
      </div>

      <div class="content-card">
        <div class="card-header">
          <h2 class="card-title">Liste Vigiles</h2>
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
            <router-link to="/vigiles/create" class="btn-primary">
              <span>Ajouter un vigile</span>
            </router-link>
          </div>
        </div>

        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Email</th>
                <th>Matricule</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="vigile in vigilesList" :key="vigile.id">
                <td>{{ vigile.nom }}</td>
                <td>{{ vigile.prenom }}</td>
                <td>{{ vigile.email }}</td>
                <td>{{ vigile.matricule }}</td>
                <td class="actions-cell">
                  <router-link
                    :to="`/vigiles/${vigile.id}/edit`"
                    class="action-btn edit-btn"
                    title="Modifier"
                  >
                    <Icon name="edit" :size="16" />
                  </router-link>
                  <button
                    class="action-btn delete-btn"
                    title="Supprimer"
                    @click="showDeleteConfirmation(vigile)"
                  >
                    <Icon name="trash" :size="16" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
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
          Êtes-vous sûr de vouloir supprimer le vigile
          <strong>"{{ vigileToDelete?.nom }}"</strong> ?
        </p>
        <p class="warning-subtext">
          Cette action est irréversible et supprimera définitivement toutes les
          données associées à ce vigile.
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
</template>

<script setup>
import { ref, onMounted } from 'vue';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import Icon from '@/components/ui/Icon.vue';
import { getAllVigiles } from '@/services/vigileService';

const vigilesList = ref([]);

onMounted(async () => {
  try {
    const vigiles = await getAllVigiles();
    // Adapter les champs pour correspondre à l'affichage (poste/dateEmbauche si besoin)
    vigilesList.value = vigiles.map((v) => ({
      id: v.id,
      nom: v.nom,
      prenom: v.prenom,
      email: v.email,
      matricule: v.matricule,
    }));
  } catch (e) {
    console.error('Erreur chargement vigiles:', e);
  }
});
// ...existing code...

// Suppression (copie stricte admin)
const showDeleteModal = ref(false);
const vigileToDelete = ref(null);
const isDeleting = ref(false);

const showDeleteConfirmation = (vigile) => {
  vigileToDelete.value = vigile;
  showDeleteModal.value = true;
};

const cancelDelete = () => {
  showDeleteModal.value = false;
  vigileToDelete.value = null;
  isDeleting.value = false;
};

const confirmDelete = async () => {
  if (!vigileToDelete.value) return;

  isDeleting.value = true;

  try {
    // TODO: Faire l'appel API pour supprimer le vigile
    console.log('Suppression du vigile ID:', vigileToDelete.value.id);

    // Simulation d'appel API avec délai
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // await vigileService.delete(vigileToDelete.value.id);

    // Retirer de la liste locale
    vigilesList.value = vigilesList.value.filter(
      (vigile) => vigile.id !== vigileToDelete.value.id
    );

    // Fermer la modal
    cancelDelete();

    // TODO: Afficher une notification de succès
    console.log('Vigile supprimé avec succès');
  } catch (error) {
    console.error('Erreur lors de la suppression du vigile:', error);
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

.status {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status.actif {
  background-color: #f0fdf4;
  color: var(--green);
}

.status.inactif {
  background-color: #fef2f2;
  color: var(--red);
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

/* Modal de confirmation de suppression */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.delete-modal {
  background: white;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #eee;
  background-color: #fff5f5;
}

.modal-header h3 {
  margin: 0;
  color: var(--red);
  font-size: 1.25rem;
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
  color: #666;
  border-radius: 4px;
}

.close-btn:hover {
  background-color: #f0f0f0;
}

.modal-body {
  padding: 2rem;
  text-align: center;
}

.warning-icon {
  margin-bottom: 1rem;
  color: var(--red);
}

.warning-text {
  font-size: 1.1rem;
  color: var(--dark-blue);
  margin: 0 0 1rem 0;
  font-weight: 500;
}

.warning-text strong {
  color: var(--red);
}

.warning-subtext {
  font-size: 0.9rem;
  color: #666;
  margin: 0;
}

.modal-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  padding: 1.5rem;
  border-top: 1px solid #eee;
  background-color: #f8f9fa;
}

/* Styles Bootstrap-like pour les boutons */
.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid transparent;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 120px;
}

.btn:focus {
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0.1);
}

.btn-outline-secondary {
  color: #6c757d;
  border-color: #6c757d;
  background-color: transparent;
}

.btn-outline-secondary:hover {
  color: white;
  background-color: #6c757d;
  border-color: #6c757d;
}

.btn-outline-danger {
  color: #dc3545;
  border-color: #dc3545;
  background-color: transparent;
}

.btn-outline-danger:hover:not(:disabled) {
  color: white;
  background-color: #dc3545;
  border-color: #dc3545;
}

.btn-outline-danger:disabled {
  color: #dc3545;
  background-color: transparent;
  border-color: #dc3545;
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-outline-danger:disabled:hover {
  color: #dc3545;
  background-color: transparent;
  border-color: #dc3545;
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

  .modal-actions {
    flex-direction: column;
  }

  .delete-modal {
    width: 95%;
    margin: 1rem;
  }
}
</style>
