<template>
  <div class="dashboard-layout">
    <!-- Sidebar -->
    <AppSidebar />

    <!-- Contenu principal -->
    <main class="dashboard-content">
      <div class="dashboard-header">
        <h1>Dashboard</h1>
      </div>

      <!-- Cartes statistiques -->
      <section class="stats-section">
        <h2>Totales activités</h2>
        <div class="stats-grid">
          <div class="stat-card stat-presences">
            <div class="stat-number">{{ stats.presences }}</div>
            <div class="stat-label">Présences</div>
          </div>

          <div class="stat-card stat-retards">
            <div class="stat-number">{{ stats.retards }}</div>
            <div class="stat-label">Retards</div>
          </div>

          <div class="stat-card stat-absences">
            <div class="stat-number">{{ stats.absences }}</div>
            <div class="stat-label">Absences</div>
          </div>

          <div class="stat-card stat-attentes">
            <div class="stat-number">{{ stats.enAttentes }}</div>
            <div class="stat-label">En attentes</div>
          </div>
        </div>
      </section>

      <!-- Section graphiques -->
      <section class="charts-section">
        <!-- Graphique donut -->
        <div class="chart-container">
          <h3>Statistiques activités</h3>
          <canvas ref="donutChart" class="donut-chart"></canvas>
        </div>

        <!-- Graphique barres -->
        <div class="chart-container">
          <h3>Activités de la semaine</h3>
          <canvas ref="barChart" class="bar-chart"></canvas>
        </div>
      </section>

      <!-- Tableau cours du jour -->
      <section class="table-section">
        <div class="table-header">
          <h3>Cours du jour</h3>
        </div>
        <div class="table-container">
          <table class="cours-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Heure début</th>
                <th>Heure fin</th>
                <th>Filière</th>
                <th>Date du cours</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="cours in coursJour" :key="cours.id">
                <td>{{ cours.nom }}</td>
                <td>{{ cours.heureDebut }}</td>
                <td>{{ cours.heureFin }}</td>
                <td>{{ cours.filiere }}</td>
                <td>{{ formatDate(cours.date) }}</td>
                <td>
                  <button class="btn-edit">
                    <Icon name="edit" :size="14" />
                  </button>
                  <button class="btn-delete">
                    <Icon name="trash" :size="14" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { Chart, registerables } from 'chart.js';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import Icon from '@/components/ui/Icon.vue';
import {
  getGlobalStats,
  getAllAbsences,
  getWeeklyStats,
} from '@/services/statistiqueService';

Chart.register(...registerables);

// Données réactives
const stats = ref({
  presences: 0,
  retards: 0,
  absences: 0,
  enAttentes: 0,
});

const coursJour = ref([]);

// Références pour les graphiques
const donutChart = ref(null);
const barChart = ref(null);

// Créer le graphique donut
const createDonutChart = () => {
  const ctx = donutChart.value.getContext('2d');

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Présences', 'Retards', 'Absences', 'En attentes'],
      datasets: [
        {
          data: [
            stats.value.presences,
            stats.value.retards,
            stats.value.absences,
            stats.value.enAttentes,
          ],
          backgroundColor: ['#76CCA0', '#006D86', '#FF0000', '#F19120'],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom',
        },
      },
    },
  });
};

// Créer le graphique barres avec vraies données
let barChartInstance = null;
const createBarChart = (weeklyStats = null) => {
  const ctx = barChart.value.getContext('2d');
  // Labels pour les jours (1=Dimanche, 2=Lundi, ...)
  const dayLabels = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  let presences = [0, 0, 0, 0, 0, 0, 0];
  let retards = [0, 0, 0, 0, 0, 0, 0];
  let absences = [0, 0, 0, 0, 0, 0, 0];
  if (weeklyStats) {
    weeklyStats.forEach((row) => {
      const idx = (row.dayOfWeek - 1) % 7; // 1=Dimanche, 2=Lundi, ...
      presences[idx] = row.presences;
      retards[idx] = row.retards;
      absences[idx] = row.absences;
    });
  }
  if (barChartInstance) barChartInstance.destroy();
  barChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: dayLabels,
      datasets: [
        {
          label: 'Présences',
          data: presences,
          backgroundColor: '#76CCA0',
        },
        {
          label: 'Retards',
          data: retards,
          backgroundColor: '#006D86',
        },
        {
          label: 'Absences',
          data: absences,
          backgroundColor: '#FF0000',
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });
};

// Formater la date
const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('fr-FR');
};

// Initialisation des graphiques et chargement des données réelles
onMounted(async () => {
  // Charger les statistiques globales
  try {
    const globalStats = await getGlobalStats();
    stats.value.presences = globalStats.presences || 0;
    stats.value.retards = globalStats.retards || 0;
    stats.value.absences = globalStats.absences || 0;
    stats.value.enAttentes = globalStats.justif_en_attente || 0;
  } catch (e) {
    console.error('Erreur chargement stats:', e);
  }

  // Charger les absences du jour (pour le tableau)
  try {
    const allAbsences = await getAllAbsences();
    // Filtrer pour ne garder que les absences du jour
    const today = new Date().toISOString().slice(0, 10);
    coursJour.value = allAbsences.filter(
      (abs) => abs.date && abs.date.slice(0, 10) === today
    );
  } catch (e) {
    console.error('Erreur chargement absences:', e);
  }

  // Charger les stats hebdomadaires pour le graphique barres
  try {
    const weeklyStats = await getWeeklyStats();
    createBarChart(weeklyStats);
  } catch (e) {
    console.error('Erreur chargement stats semaine:', e);
    createBarChart(); // fallback vide
  }

  createDonutChart();
});
</script>

<style scoped>
.dashboard-layout {
  display: flex;
  min-height: 100vh;
  font-family: 'Montserrat', sans-serif;
}

.dashboard-content {
  flex: 1;
  padding: 2rem;
  background-color: #f5f5f5;
  margin-left: 250px;
}

.dashboard-header {
  margin-bottom: 2rem;
}

.dashboard-header h1 {
  color: #442a1b;
  font-size: 2rem;
  font-weight: 700;
}

.stats-section {
  margin-bottom: 2rem;
}

.stats-section h2 {
  color: #442a1b;
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 1rem;
  font-weight: 500;
  color: white;
  padding: 0.5rem;
  border-radius: 6px;
}

.stat-presences .stat-number {
  color: #76cca0;
}
.stat-presences .stat-label {
  background-color: #76cca0;
}

.stat-retards .stat-number {
  color: #006d86;
}
.stat-retards .stat-label {
  background-color: #006d86;
}

.stat-absences .stat-number {
  color: #ff0000;
}
.stat-absences .stat-label {
  background-color: #ff0000;
}

.stat-attentes .stat-number {
  color: #f19120;
}
.stat-attentes .stat-label {
  background-color: #f19120;
}

.charts-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 2rem;
}

.chart-container {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.chart-container h3 {
  color: #442a1b;
  margin-bottom: 1rem;
  font-size: 1.2rem;
  font-weight: 600;
}

.donut-chart,
.bar-chart {
  max-height: 300px;
}

.table-section {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.table-header {
  background-color: #374957;
  color: white;
  padding: 1rem 1.5rem;
}

.table-header h3 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 600;
}

.table-container {
  overflow-x: auto;
}

.cours-table {
  width: 100%;
  border-collapse: collapse;
}

.cours-table th,
.cours-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #f0f0f0;
}

.cours-table th {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #442a1b;
}

.btn-edit,
.btn-delete {
  background: none;
  border: none;
  cursor: pointer;
  margin: 0 0.25rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.3s ease;
}

.btn-edit:hover {
  background-color: #e3f2fd;
}

.btn-delete:hover {
  background-color: #ffebee;
}

/* Responsive */
@media (max-width: 1024px) {
  .dashboard-content {
    margin-left: 0;
    padding: 1rem;
  }

  .charts-section {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
