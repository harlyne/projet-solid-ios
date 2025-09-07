<template>
  <div>
    <AdminForm
      v-if="!isLoading && admin"
      :isOpen="true"
      :admin="admin"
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
import AdminForm from '@/components/forms/AdminForm.vue';
import { getAdminById, updateAdmin } from '@/services/adminService';
import './admin.css';

const route = useRoute();
const router = useRouter();

const admin = ref(null);
const isLoading = ref(true);

onMounted(async () => {
  const adminId = parseInt(route.params.id);
  try {
    const data = await getAdminById(adminId);
    admin.value = data;
  } catch (e) {
    console.error('Erreur chargement admin:', e);
  } finally {
    isLoading.value = false;
  }
});

function handleClose() {
  router.push('/admins');
}

async function handleSubmit(updatedAdmin) {
  try {
    await updateAdmin(updatedAdmin.id, {
      nom: updatedAdmin.nom,
      prenom: updatedAdmin.prenom,
      email: updatedAdmin.email,
      // matricule non modifiable
    });
    router.push('/admins');
  } catch (e) {
    console.error('Erreur lors de la modification:', e);
  }
}
</script>
