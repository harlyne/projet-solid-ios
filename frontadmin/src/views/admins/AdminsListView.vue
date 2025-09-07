<template>
  <div class="main-content">
    <AppSidebar />
    <div class="content-area">
      <div class="page-header">
        <h1 class="page-title">Gestion des Administrateurs</h1>
        <p class="page-description">
          Gérez les comptes administrateurs du système
        </p>
      </div>

      <div class="content-card">
        <div class="card-header">
          <h2 class="card-title">Liste Administrateurs</h2>
          <div class="header-actions">
            <div class="search-box">
              <input
                type="text"
                placeholder="Rechercher un administrateur..."
                class="search-input"
                v-model="searchQuery"
                @keyup.enter="performSearch"
              />
              <button class="search-btn" @click="performSearch">
                <Icon name="magnifying-glass" :size="16" />
              </button>
            </div>
            <router-link to="/admins/create" class="btn-primary">
              <span>Ajouter un administrateur</span>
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
              <tr v-for="admin in adminsList" :key="admin.id">
                <td>{{ admin.nom }}</td>
                <td>{{ admin.prenom }}</td>
                <td>{{ admin.email }}</td>
                <td>{{ admin.matricule }}</td>
                <td class="actions-cell">
                  <router-link
                    :to="`/admins/${admin.id}/edit`"
                    class="action-btn edit-btn"
                    title="Modifier"
                  >
                    <Icon name="edit" :size="16" />
                  </router-link>
                  <button
                    class="action-btn delete-btn"
                    title="Supprimer"
                    @click="showDeleteConfirmation(admin)"
                  >
                    <Icon name="trash" :size="16" />
                  </button>
                </td>
              </tr>
              <tr v-if="adminsList.length === 0">
                <td colspan="5" class="no-data">
                  <div class="no-data-content">
                    <Icon name="warning" :size="32" color="#999" />
                    <p>
                      {{
                        searchQuery || selectedRole
                          ? 'Aucun administrateur trouvé pour cette recherche'
                          : 'Aucun administrateur disponible'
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
            Êtes-vous sûr de vouloir supprimer l'administrateur
            <strong>"{{ adminToDelete?.nom }}"</strong> ?
          </p>
          <p class="warning-subtext">
            Cette action est irréversible et supprimera définitivement toutes
            les données associées à cet administrateur.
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
import './admin.css';
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import Icon from '@/components/ui/Icon.vue';
import {
  getAllAdmins,
  deleteAdmin,
  searchAdmins,
} from '@/services/adminService';

const router = useRouter();

// État réactif
const searchQuery = ref('');
// ...existing code...
const isDeleting = ref(false);

// État pour la modal de suppression
const showDeleteModal = ref(false);
const adminToDelete = ref(null);
const adminsList = ref([]);

// ...existing code...

// Fonction de recherche côté backend
const performSearch = async () => {
  try {
    const params = {};
    if (searchQuery.value.trim()) {
      params.nom = searchQuery.value;
      params.prenom = searchQuery.value;
      params.matricule = searchQuery.value;
    }
    adminsList.value =
      Object.keys(params).length > 0
        ? await searchAdmins(params)
        : await getAllAdmins();
  } catch (e) {
    console.error('Erreur recherche admins:', e);
  }
};

// ...existing code...

onMounted(async () => {
  // Charger la vraie liste des admins depuis le backend
  await performSearch();
});

// ...existing code...

// Fonctions de gestion de la suppression
const showDeleteConfirmation = (admin) => {
  adminToDelete.value = admin;
  showDeleteModal.value = true;
};

const cancelDelete = () => {
  showDeleteModal.value = false;
  adminToDelete.value = null;
  isDeleting.value = false;
};

const confirmDelete = async () => {
  if (!adminToDelete.value) return;

  isDeleting.value = true;

  try {
    await deleteAdmin(adminToDelete.value.id);

    adminsList.value = adminsList.value.filter(
      (admin) => admin.id !== adminToDelete.value.id
    );

    cancelDelete();

    console.log('Administrateur supprimé avec succès');
  } catch (error) {
    console.error("Erreur lors de la suppression de l'administrateur:", error);
    isDeleting.value = false;
  }
};
</script>
