<template>
  <div class="main-content">
    <AppSidebar />
    <div class="content-area">
      <div class="page-header">
        <h1 class="page-title">Gestion des Cours</h1>
        <p class="page-description">Gérez les cours et les matières</p>
      </div>

      <div class="content-card">
        <div class="card-header">
          <h2 class="card-title">Liste Cours</h2>
          <div class="header-actions">
            <div class="search-box">
              <input
                type="text"
                placeholder="Rechercher un cours..."
                class="search-input"
                v-model="searchQuery"
                @input="performSearch"
              />
              <button class="search-btn">
                <Icon name="magnifying-glass" :size="16" />
              </button>
            </div>
            <div class="filter-container">
              <button
                class="filter-btn"
                @click="toggleFilterDropdown"
                title="Filtrer par filière"
              >
                <Icon name="filter" :size="16" />
                <span v-if="selectedFiliere" class="filter-badge">{{
                  selectedFiliere
                }}</span>
              </button>
              <div v-if="showFilterDropdown" class="filter-dropdown">
                <div class="filter-option" @click="selectFiliere('')">
                  <span>Toutes les filières</span>
                </div>
                <div
                  v-for="filiere in availableFilieres"
                  :key="filiere"
                  class="filter-option"
                  @click="selectFiliere(filiere)"
                  :class="{ active: selectedFiliere === filiere }"
                >
                  <span>{{ filiere }}</span>
                </div>
              </div>
            </div>
            <router-link to="/cours/create" class="btn-primary">
              <span>Ajouter un cours</span>
            </router-link>
          </div>
        </div>

        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Code</th>
                <th>Enseignant</th>
                <th>Filière</th>
                <th>Date création</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="cours in filteredCoursList" :key="cours.id">
                <td>{{ cours.nom }}</td>
                <td>{{ cours.code }}</td>
                <td>{{ cours.enseignant }}</td>
                <td>{{ cours.filiere }}</td>
                <td>{{ cours.dateCreation }}</td>
                <td class="actions-cell">
                  <router-link
                    :to="`/cours/${cours.id}/edit`"
                    class="action-btn edit-btn"
                    title="Modifier"
                  >
                    <Icon name="edit" :size="16" />
                  </router-link>
                  <button
                    class="action-btn delete-btn"
                    title="Supprimer"
                    @click="showDeleteConfirmation(cours)"
                  >
                    <Icon name="trash" :size="16" />
                  </button>
                </td>
              </tr>
              <tr v-if="filteredCoursList.length === 0">
                <td colspan="6" class="no-data">
                  <div class="no-data-content">
                    <Icon name="warning" :size="32" color="#999" />
                    <p>
                      {{
                        searchQuery || selectedFiliere
                          ? 'Aucun cours trouvé pour cette recherche'
                          : 'Aucun cours disponible'
                      }}
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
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
            Êtes-vous sûr de vouloir supprimer le cours
            <strong>"{{ coursToDelete?.nom }}"</strong> ?
          </p>
          <p class="warning-subtext">
            Cette action est irréversible et supprimera définitivement toutes
            les données associées à ce cours.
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
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import Icon from '@/components/ui/Icon.vue';

const router = useRouter();

// État pour la modal de suppression
const showDeleteModal = ref(false);
const coursToDelete = ref(null);
const isDeleting = ref(false);

// États pour la recherche et les filtres
const searchQuery = ref('');
const selectedFiliere = ref('');
const showFilterDropdown = ref(false);

// Données fictives pour démonstration
import { getAllCours } from '@/services/coursService';

const coursList = ref([]);

onMounted(async () => {
  try {
    const cours = await getAllCours();
    coursList.value = cours.map((c) => ({
      ...c,
      dateCreation: c.dateCreation || c.created_at || '',
    }));
  } catch (e) {
    console.error('Erreur chargement cours:', e);
  }
});

// Computed pour les filières disponibles
const availableFilieres = computed(() => {
  const filieres = [...new Set(coursList.value.map((cours) => cours.filiere))];
  return filieres.sort();
});

// Computed pour la liste filtrée des cours
const filteredCoursList = computed(() => {
  let filtered = coursList.value;

  // Filtre par recherche
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase().trim();
    filtered = filtered.filter(
      (cours) =>
        cours.nom.toLowerCase().includes(query) ||
        cours.code.toLowerCase().includes(query) ||
        cours.enseignant.toLowerCase().includes(query) ||
        cours.filiere.toLowerCase().includes(query)
    );
  }

  // Filtre par filière
  if (selectedFiliere.value) {
    filtered = filtered.filter(
      (cours) => cours.filiere === selectedFiliere.value
    );
  }

  return filtered;
});

// Fonctions de recherche et filtrage
const performSearch = () => {
  // La recherche est automatique grâce au computed filteredCoursList
  console.log('Recherche:', searchQuery.value);
};

const toggleFilterDropdown = () => {
  showFilterDropdown.value = !showFilterDropdown.value;
};

const selectFiliere = (filiere) => {
  selectedFiliere.value = filiere;
  showFilterDropdown.value = false;
  console.log('Filtre par filière:', filiere || 'Toutes');
};

// Fermer le dropdown de filtre quand on clique ailleurs
const closeFilterDropdown = (event) => {
  if (!event.target.closest('.filter-container')) {
    showFilterDropdown.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', closeFilterDropdown);
});

onUnmounted(() => {
  document.removeEventListener('click', closeFilterDropdown);
});

// Fonctions de gestion de la suppression
const showDeleteConfirmation = (cours) => {
  coursToDelete.value = cours;
  showDeleteModal.value = true;
};

const cancelDelete = () => {
  showDeleteModal.value = false;
  coursToDelete.value = null;
  isDeleting.value = false;
};

const confirmDelete = async () => {
  if (!coursToDelete.value) return;

  isDeleting.value = true;

  try {
    // TODO: Faire l'appel API pour supprimer le cours
    console.log('Suppression du cours ID:', coursToDelete.value.id);

    // Simulation d'appel API avec délai
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // await coursService.delete(coursToDelete.value.id);

    // Retirer de la liste locale
    coursList.value = coursList.value.filter(
      (cours) => cours.id !== coursToDelete.value.id
    );

    // Fermer la modal
    cancelDelete();

    // TODO: Afficher une notification de succès
    console.log('Cours supprimé avec succès');
  } catch (error) {
    console.error('Erreur lors de la suppression du cours:', error);
    isDeleting.value = false;
    // TODO: Afficher une notification d'erreur
  }
};

const deleteCours = async (coursId) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce cours ?')) {
    try {
      // TODO: Faire l'appel API pour supprimer le cours
      console.log('Suppression du cours ID:', coursId);

      // Simulation de suppression
      // await coursService.delete(coursId);

      // Retirer de la liste locale
      coursList.value = coursList.value.filter((cours) => cours.id !== coursId);
    } catch (error) {
      console.error('Erreur lors de la suppression du cours:', error);
      // TODO: Gérer l'affichage des erreurs
    }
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

.filter-container {
  position: relative;
}

.filter-badge {
  background-color: var(--orange);
  color: white;
  font-size: 0.75rem;
  padding: 0.2rem 0.5rem;
  border-radius: 10px;
  margin-left: 0.5rem;
  font-weight: 500;
}

.filter-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  min-width: 200px;
  margin-top: 0.5rem;
  border: 1px solid #e9ecef;
}

.filter-option {
  padding: 0.75rem 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-bottom: 1px solid #f8f9fa;
}

.filter-option:last-child {
  border-bottom: none;
}

.filter-option:hover {
  background-color: #f8f9fa;
}

.filter-option.active {
  background-color: var(--orange);
  color: white;
}

.filter-option.active:hover {
  background-color: #e68616;
}

.no-data {
  text-align: center;
  padding: 3rem 1rem;
  color: #666;
}

.no-data-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.no-data-content p {
  margin: 0;
  font-size: 1rem;
  color: #999;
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
  line-height: 1.4;
}

.modal-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  padding: 1.5rem;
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

.btn-cancel {
  background: #f8f9fa;
  color: #666;
  border: 1px solid #ddd;
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-cancel:hover {
  background: #e9ecef;
}

.btn-delete {
  background-color: var(--red);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.btn-delete:hover:not(:disabled) {
  background-color: #d32f2f;
}

.btn-delete:disabled {
  background-color: #ffcdd2;
  cursor: not-allowed;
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
</style>
