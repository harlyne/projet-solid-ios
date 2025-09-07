<template>
  <div class="main-content">
    <AppSidebar />
    <div class="content-area">
      <div class="page-header">
        <h1 class="page-title">Gestion de la Présence</h1>
        <p class="page-description">
          Suivez et gérez les absences des étudiants
        </p>
      </div>

      <div class="content-card">
        <div class="card-header">
          <h2 class="card-title">Liste des Absences</h2>
          <div class="header-actions">
            <div class="search-box">
              <input
                type="text"
                placeholder="Rechercher un étudiant, cours..."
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
          <div v-if="absencesLoading" class="loading-message">
            Chargement des absences...
          </div>
          <div v-else-if="absencesError" class="error-message">
            {{ absencesError }}
          </div>
          <table v-else class="data-table">
            <thead>
              <tr>
                <th>Étudiant ID</th>
                <th>Nom Étudiant</th>
                <th>Prénom Étudiant</th>
                <th>Cours ID</th>
                <th>Vigile ID</th>
                <th>Nom Vigile</th>
                <th>Prénom Vigile</th>
                <th>Date</th>
                <th>Heure pointage</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="absence in absencesList" :key="absence.id">
                <td>{{ absence.etudiant_id }}</td>
                <td>{{ absence.nom_etudiant }}</td>
                <td>{{ absence.prenom_etudiant }}</td>
                <td>{{ absence.cours_id }}</td>
                <td>{{ absence.vigile_id }}</td>
                <td>{{ absence.nom_vigile }}</td>
                <td>{{ absence.prenom_vigile }}</td>
                <td>{{ absence.date }}</td>
                <td>{{ absence.pointage_heure || '-' }}</td>
                <td>
                  <span
                    :class="[
                      'status',
                      absence.statut ? absence.statut.toLowerCase() : '',
                    ]"
                  >
                    {{ absence.statut }}
                  </span>
                </td>
                <td class="actions-cell">
                  <!-- <button class="action-btn edit-btn" title="Modifier">
                    <Icon name="edit" :size="16" />
                  </button> -->
                  <button
                    class="action-btn delete-btn"
                    title="Supprimer"
                    disabled
                  >
                    <Icon name="trash" :size="16" />
                  </button>
                </td>
              </tr>
              <tr v-if="absencesList.length === 0">
                <td colspan="11" class="no-data">
                  <div class="no-data-content">
                    <Icon name="warning" :size="32" color="#999" />
                    <p>
                      {{
                        searchQuery || selectedStatut
                          ? 'Aucune absence trouvée pour cette recherche'
                          : 'Aucune absence disponible'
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
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import Icon from '@/components/ui/Icon.vue';
import { getAllAbsences, searchAbsences } from '@/services/absenceService';
import './absence.css';

const absencesList = ref([]);
const absencesError = ref('');
const absencesLoading = ref(true);
const searchQuery = ref('');
const selectedStatut = ref('');
const showFilterDropdown = ref(false);

// Liste fixe des statuts possibles
const availableStatuts = ref(['PRESENT', 'ABSENT', 'RETARD', 'JUSTIFIE']);

// Fonction de recherche et filtrage côté backend
const performSearch = async () => {
  try {
    absencesLoading.value = true;
    absencesError.value = '';
    console.log('Début de performSearch');

    const params = {};

    // Pour la recherche textuelle, on utilise le même terme pour tous les champs (logique OR dans le backend)
    if (searchQuery.value.trim()) {
      params.nom_etudiant = searchQuery.value;
      params.prenom_etudiant = searchQuery.value;
      params.cours_nom = searchQuery.value;
      params.vigile_nom = searchQuery.value;
      params.vigile_prenom = searchQuery.value;
    }

    // Pour le filtre, on utilise uniquement le statut
    if (selectedStatut.value) {
      params.statut = selectedStatut.value;
    }

    console.log('Paramètres de recherche:', params);

    const data =
      Object.keys(params).length > 0
        ? await searchAbsences(params)
        : await getAllAbsences();

    console.log('Données reçues:', data);

    absencesList.value = data.map((abs) => ({
      id: abs.id,
      date: abs.date ? abs.date.split('T')[0] : '',
      pointage_heure: abs.pointage_heure
        ? abs.pointage_heure.substring(0, 5)
        : '',
      statut: abs.statut || '',
      etudiant_id: abs.etudiant_id,
      nom_etudiant: abs.nom_etudiant || '',
      prenom_etudiant: abs.prenom_etudiant || '',
      etudiant_nom: abs.etudiant_nom || '',
      etudiant_prenom: abs.etudiant_prenom || '',
      cours_id: abs.cours_id,
      cours_nom: abs.cours_nom || '',
      vigile_id: abs.vigile_id,
      nom_vigile: abs.nom_vigile || '',
      prenom_vigile: abs.prenom_vigile || '',
      vigile_nom: abs.vigile_nom || '',
      vigile_prenom: abs.vigile_prenom || '',
    }));

    console.log('Liste mise à jour:', absencesList.value.length, 'éléments');
  } catch (e) {
    console.error('Erreur recherche absences:', e);
    absencesError.value = 'Erreur lors du chargement des absences';
  } finally {
    absencesLoading.value = false;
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

// Fermer le dropdown de filtre quand on clique ailleurs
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
</script>

<style scoped>
.main-content {
  display: flex;
}

.content-area {
  flex: 1;
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
}

.page-description {
  font-size: 14px;
  color: #666;
}

.content-card {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.card-header {
  background: #f5f5f5;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-title {
  font-size: 18px;
  font-weight: 500;
  margin: 0;
}

.header-actions {
  display: flex;
  align-items: center;
}

.search-box {
  display: flex;
  align-items: center;
  margin-right: 10px;
}

.search-input {
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 8px;
  font-size: 14px;
}

.search-btn {
  background: #007bff;
  border: none;
  border-radius: 4px;
  color: #fff;
  padding: 8px 12px;
  cursor: pointer;
}

.filter-btn {
  background: transparent;
  border: none;
  cursor: pointer;
}

.table-container {
  padding: 15px;
}

.loading-message {
  text-align: center;
  padding: 20px;
  font-size: 16px;
  color: #007bff;
}

.error-message {
  text-align: center;
  padding: 20px;
  font-size: 16px;
  color: red;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th,
.data-table td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: left;
}

.data-table th {
  background: #f2f2f2;
  font-weight: 500;
}

.badge {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
}

.status {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
}

.absent {
  background-color: #f8d7da;
  color: #721c24;
}

.present {
  background-color: #d4edda;
  color: #155724;
}

.late {
  background-color: #fff3cd;
  color: #856404;
}
</style>
