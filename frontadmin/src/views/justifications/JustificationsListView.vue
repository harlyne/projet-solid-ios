<template>
  <div class="main-content">
    <AppSidebar />
    <div class="content-area">
      <div class="page-header">
        <h1 class="page-title">Gestion des Justifications</h1>
        <p class="page-description">
          Examinez et validez les justifications d'absence
        </p>
      </div>

      <div class="content-card">
        <div class="card-header">
          <h2 class="card-title">Liste des Justifications</h2>
          <div class="header-actions">
            <div class="search-box">
              <input
                type="text"
                placeholder="Rechercher un étudiant, motif..."
                class="search-input"
                v-model="searchQuery"
                @keyup.enter="performSearch"
              />
              <button class="search-btn" @click="performSearch">
                <Icon name="magnifying-glass" :size="16" />
              </button>
            </div>
            <div class="filter-container">
              <button
                class="filter-btn"
                @click="toggleFilterDropdown"
                title="Filtrer par statut"
              >
                <Icon name="filter" :size="16" />
                <span v-if="selectedStatut" class="filter-badge">{{
                  selectedStatut
                }}</span>
              </button>
              <div v-if="showFilterDropdown" class="filter-dropdown">
                <div
                  class="filter-option"
                  @click="selectStatut('')"
                  :class="{ active: selectedStatut === '' }"
                >
                  <span>Tous les statuts</span>
                  <Icon
                    v-if="selectedStatut === ''"
                    name="check"
                    :size="16"
                    class="check-icon"
                  />
                </div>
                <div
                  v-for="statut in availableStatuts"
                  :key="statut"
                  class="filter-option"
                  @click="selectStatut(statut)"
                  :class="{ active: selectedStatut === statut }"
                >
                  <span>{{ statut }}</span>
                  <Icon
                    v-if="selectedStatut === statut"
                    name="check"
                    :size="16"
                    class="check-icon"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom étudiant</th>
                <th>Prénom étudiant</th>
                <th>Filière</th>
                <th>Cours</th>
                <th>Motif</th>
                <th>Nom admin</th>
                <th>Prénom admin</th>
                <th>Date création</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="justification in justificationsList"
                :key="justification.id"
              >
                <td>{{ justification.id }}</td>
                <td>{{ justification.nom_etudiant }}</td>
                <td>{{ justification.prenom_etudiant }}</td>
                <td>{{ justification.filiere_etudiant }}</td>
                <td>{{ justification.cours_etudiant }}</td>
                <td>
                  <span class="motif-preview">{{
                    getMotifPreview(justification.motif)
                  }}</span>
                </td>
                <td>{{ justification.nom_admin }}</td>
                <td>{{ justification.prenom_admin }}</td>
                <td>{{ justification.date }}</td>
                <td>
                  <span
                    :class="[
                      'status',
                      justification.statut
                        ? justification.statut.toLowerCase()
                        : '',
                    ]"
                  >
                    {{ justification.statut }}
                  </span>
                </td>
                <td class="actions-cell">
                  <button class="btn-view" @click="voirMotif(justification)">
                    Voir
                  </button>
                  <template v-if="justification.statut === 'en_attente'">
                    <button class="btn-accept" @click="accepter(justification)">
                      Accepter
                    </button>
                    <button class="btn-reject" @click="rejeter(justification)">
                      Refuser
                    </button>
                  </template>
                </td>
              </tr>
              <tr v-if="justificationsList.length === 0">
                <td colspan="11" class="no-data">
                  <div class="no-data-content">
                    <Icon name="warning" :size="32" color="#999" />
                    <p>
                      {{
                        searchQuery || selectedStatut
                          ? 'Aucune justification trouvée pour cette recherche'
                          : 'Aucune justification disponible'
                      }}
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Modal pour voir le motif -->
        <div v-if="showMotifModal" class="modal-overlay">
          <div class="modal-content motif-modal-content">
            <h3>Détail du motif</h3>
            <div class="motif-full-text">{{ motifDetail }}</div>
            <button class="btn-close-modal" @click="showMotifModal = false">
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import './justification.css';
import { ref, onMounted, onUnmounted } from 'vue';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import Icon from '@/components/ui/Icon.vue';
import {
  getAllJustifications,
  searchJustifications,
  updateJustification,
} from '@/services/justificationService';

const showMotifModal = ref(false);
const motifDetail = ref('');

const justificationsList = ref([]);
const justificationsError = ref('');
const justificationsLoading = ref(false);
const searchQuery = ref('');
const selectedStatut = ref('');
const showFilterDropdown = ref(false);
const availableStatuts = ref(['en_attente', 'valide', 'refuse']);

function voirMotif(justification) {
  motifDetail.value = justification.motif;
  showMotifModal.value = true;
}

function getMotifPreview(motif) {
  if (!motif) return '';
  const words = motif.split(' ');
  if (motif.length > 40 || words.length > 8) {
    return words.slice(0, 8).join(' ').slice(0, 40) + '...';
  }
  return motif;
}

const performSearch = async () => {
  try {
    justificationsLoading.value = true;
    justificationsError.value = '';
    const params = {};
    if (searchQuery.value.trim()) {
      params.nom_etudiant = searchQuery.value;
      params.prenom_etudiant = searchQuery.value;
      params.motif = searchQuery.value;
      params.nom_admin = searchQuery.value;
      params.prenom_admin = searchQuery.value;
    }
    if (selectedStatut.value) {
      params.statut = selectedStatut.value;
    }
    const data =
      Object.keys(params).length > 0
        ? await searchJustifications(params)
        : await getAllJustifications();
    justificationsList.value = data.map((justif) => ({
      id: justif.id,
      date: justif.created_at ? justif.created_at.split('T')[0] : '',
      absence_id: justif.absence_id,
      etudiant_id: justif.etudiant_id,
      nom_etudiant: justif.nom_etudiant || '',
      prenom_etudiant: justif.prenom_etudiant || '',
      filiere_etudiant: justif.filiere_etudiant || '',
      cours_etudiant: justif.cours_etudiant || '',
      motif: justif.motif || '',
      statut: justif.statut || '',
      admin_id: justif.admin_id,
      nom_admin: justif.nom_admin || '',
      prenom_admin: justif.prenom_admin || '',
    }));
  } catch (e) {
    justificationsError.value = 'Erreur lors du chargement des justifications';
    console.error('Erreur lors du chargement des justifications', e);
  } finally {
    justificationsLoading.value = false;
  }
};

const toggleFilterDropdown = () => {
  showFilterDropdown.value = !showFilterDropdown.value;
};

const selectStatut = (statut) => {
  selectedStatut.value = statut;
  showFilterDropdown.value = false;
  performSearch();
};

const closeFilterDropdown = (event) => {
  if (!event.target.closest('.filter-container')) {
    showFilterDropdown.value = false;
  }
};

onMounted(async () => {
  document.addEventListener('click', closeFilterDropdown);
  await performSearch();
});

onUnmounted(() => {
  document.removeEventListener('click', closeFilterDropdown);
});

// Fonctions pour accepter/rejeter les justifications
const accepter = async (justification) => {
  try {
    await updateJustification(justification.id, 'valide');
    console.log('Justification acceptée');
    await performSearch(); // Recharger la liste
  } catch (error) {
    console.error("Erreur lors de l'acceptation:", error);
  }
};

const rejeter = async (justification) => {
  try {
    await updateJustification(justification.id, 'refuse');
    console.log('Justification refusée');
    await performSearch(); // Recharger la liste
  } catch (error) {
    console.error('Erreur lors du refus:', error);
  }
};
</script>
