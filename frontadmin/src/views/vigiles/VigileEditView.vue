<template>
  <div>
    <VigilesForm
      v-if="!isLoading && vigile"
      :isOpen="true"
      :vigile="vigile"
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
import { getVigileById, updateVigile } from '@/services/vigileService';
import VigilesForm from '@/components/forms/VigilesForm.vue';

const route = useRoute();
const router = useRouter();

const vigile = ref(null);
const isLoading = ref(true);

onMounted(async () => {
  const vigileId = parseInt(route.params.id);
  try {
    const response = await getVigileById(vigileId);
    vigile.value = response;
    if (!vigile.value) {
      console.error('Vigile non trouvé');
      router.push('/vigiles');
      return;
    }
    isLoading.value = false;
  } catch (error) {
    console.error('Erreur lors du chargement du vigile:', error);
    router.push('/vigiles');
  }
});

const handleClose = () => {
  router.push('/vigiles');
};

const handleSubmit = async (formData) => {
  try {
    const vigilePayload = {
      nom: formData.nom,
      prenom: formData.prenom,
      email: formData.email,
      matricule: formData.matricule,
    };
    if (formData.password) {
      vigilePayload.password = formData.password;
    }
    await updateVigile(formData.id, vigilePayload);
    router.push('/vigiles');
    // TODO: Afficher une notification de succès
  } catch (error) {
    // TODO: Afficher une notification d'erreur
    console.error('Erreur lors de la modification du vigile:', error);
  }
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
