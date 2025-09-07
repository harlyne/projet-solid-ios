<template>
  <div>
    <FiliereForm
      v-if="!isLoading && filiere"
      :isOpen="true"
      :filiere="filiere"
      :isEditing="true"
      @close="handleClose"
      @submit="handleSubmit"
    />
    <div v-else-if="isLoading" class="loading">Chargement...</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import FiliereForm from '@/components/forms/FiliereForm.vue';

const route = useRoute();
const router = useRouter();

const mockFilieres = [
  { id: 1, nom: 'Informatique' },
  { id: 2, nom: 'Mathématiques' },
  { id: 3, nom: 'Économie' },
];

const filiere = ref(null);
const isLoading = ref(true);

onMounted(async () => {
  const filiereId = parseInt(route.params.id);
  // Simulation chargement
  await new Promise((resolve) => setTimeout(resolve, 500));
  filiere.value = mockFilieres.find((f) => f.id === filiereId);
  if (!filiere.value) {
    router.push('/filieres');
    return;
  }
  isLoading.value = false;
});

const handleClose = () => {
  router.push('/filieres');
};

const handleSubmit = async (formData) => {
  // Simulation d'appel API
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log('Filière modifiée (simulation):', formData);
  router.push('/filieres');
};
</script>

<style scoped>
.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 1.2rem;
  color: #666;
}
</style>
