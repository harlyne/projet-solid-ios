<template>
  <div>
    <EtudiantForm
      v-if="!isLoading && etudiant"
      :isOpen="true"
      :student="etudiant"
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
import EtudiantForm from '@/components/forms/EtudiantForm.vue';

const route = useRoute();
const router = useRouter();

const etudiant = ref(null);
const isLoading = ref(true);

// Données fictives - à remplacer par un appel API
const mockEtudiants = [
  {
    id: 1,
    nom: 'Karthi',
    email: 'karthi@gmail.com',
    matricule: 'Mat003636',
    filiere: 'Licence 2 MI',
    telephone: '+221 77 123 45 67',
    adresse: 'Dakar',
  },
  {
    id: 2,
    nom: 'Amina Diallo',
    email: 'amina.diallo@gmail.com',
    matricule: 'Mat003637',
    filiere: 'Licence 3 INFO',
    telephone: '+221 76 987 65 43',
    adresse: 'Thiès',
  },
  // ... autres étudiants ...
];

onMounted(async () => {
  const etudiantId = parseInt(route.params.id);
  etudiant.value = mockEtudiants.find((e) => e.id === etudiantId) || null;
  isLoading.value = false;
});

const handleClose = () => {
  router.push('/etudiants');
};

const handleSubmit = (updatedEtudiant) => {
  // TODO: Appel API pour sauvegarder la modification
  console.log('Etudiant modifié:', updatedEtudiant);
  router.push('/etudiants');
};
</script>
