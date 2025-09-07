<template>
  <div class="main-content">
    <AppSidebar />
    <div class="content-area">
      <div class="page-header">
        <div class="header-left">
          <h1 class="page-title">Modifier le cours</h1>
          <p class="page-description">Modifier les informations du cours</p>
        </div>
        <div class="header-actions">
          <router-link to="/cours" class="btn-secondary">
            <Icon name="circle-with-cross" :size="16" />
            Retour à la liste
          </router-link>
        </div>
      </div>

      <div class="content-card" v-if="coursData">
        <CoursForm
          :isOpen="true"
          :isEditing="true"
          :cours="coursData"
          @close="handleCancel"
          @submit="handleSubmit"
        />
      </div>

      <div v-else class="loading-state">
        <p>Chargement des données du cours...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import Icon from '@/components/ui/Icon.vue';
import CoursForm from '@/components/forms/CoursForm.vue';

const router = useRouter();
const route = useRoute();
const coursData = ref(null);

// Récupérer l'ID du cours depuis l'URL
const coursId = route.params.id;

onMounted(async () => {
  await loadCoursData();
});

const loadCoursData = async () => {
  try {
    // TODO: Faire l'appel API pour récupérer les données du cours
    console.log('Chargement du cours ID:', coursId);

    // Simulation de données pour le développement
    // const response = await coursService.getById(coursId);
    // coursData.value = response.data;

    // Données simulées
    coursData.value = {
      id: coursId,
      nom: 'Mathématiques Appliquées',
      code: 'MATH101',
      professeur: 'Dr. Amadou Fall',
      filiere: 'Licence 2 INFO',
      heureDebut: '08:00',
      heureFin: '10:00',
      jour: 'Lundi',
      salle: 'Amphi A',
      description: 'Cours de mathématiques pour informaticiens',
    };
  } catch (error) {
    console.error('Erreur lors du chargement du cours:', error);
    // Rediriger vers la liste en cas d'erreur
    router.push('/cours');
  }
};

const handleCancel = () => {
  router.push('/cours');
};

const handleSubmit = async (updatedCoursData) => {
  try {
    // TODO: Faire l'appel API pour mettre à jour le cours
    console.log('Mise à jour du cours:', updatedCoursData);

    // Simulation d'appel API
    // const response = await coursService.update(coursId, updatedCoursData);

    // Redirection après succès
    router.push('/cours');
  } catch (error) {
    console.error('Erreur lors de la mise à jour du cours:', error);
    // TODO: Gérer l'affichage des erreurs
  }
};
</script>

<style scoped>
.main-content {
  display: flex;
  min-height: 100vh;
  background-color: #f8f9fa;
}

.content-area {
  flex: 1;
  padding: 2rem;
  margin-left: 250px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
}

.header-left h1 {
  color: var(--dark-blue);
  font-size: 1.875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.page-description {
  color: #666;
  font-size: 0.875rem;
  margin: 0;
}

.btn-secondary {
  background: #f8f9fa;
  color: #666;
  border: 1px solid #ddd;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-weight: 500;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: #e9ecef;
}

.content-card {
  background: white;
  border-radius: 12px;
  padding: 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.loading-state {
  background: white;
  border-radius: 12px;
  padding: 3rem;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.loading-state p {
  color: #666;
  font-size: 1rem;
  margin: 0;
}

/* Mobile responsive */
@media (max-width: 768px) {
  .content-area {
    margin-left: 0;
    padding: 1rem;
  }

  .page-header {
    flex-direction: column;
    gap: 1rem;
  }
}
</style>
