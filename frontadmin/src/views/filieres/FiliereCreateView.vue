<template>
  <div class="main-content">
    <AppSidebar />
    <div class="content-area">
      <div class="page-header">
        <h1 class="page-title">Ajouter une Filière</h1>
        <p class="page-description">Créer une nouvelle filière</p>
      </div>
      <div class="content-card">
        <div class="card-header">
          <h2 class="card-title">Informations Filière</h2>
          <router-link to="/filieres" class="btn-back">
            <Icon name="arrow-left" :size="16" />
            <span>Retour à la liste</span>
          </router-link>
        </div>
        <form @submit.prevent="submitForm" class="form">
          <!-- Nom de la filière -->
          <div class="form-group">
            <label for="nom">Nom de la filière *</label>
            <input
              type="text"
              id="nom"
              v-model="formData.nom"
              required
              class="form-input"
              placeholder="Entrez le nom de la filière"
              :class="{ 'input-error': nomError }"
            />
            <p v-if="nomError" class="form-error">Le nom est requis</p>
          </div>
          <div class="form-actions">
            <router-link to="/filieres" class="btn-secondary">
              Annuler
            </router-link>
            <button
              type="submit"
              class="btn-primary"
              :disabled="!isFormValid || loading"
            >
              <span v-if="loading">Création...</span>
              <span v-else>Créer la filière</span>
            </button>
          </div>
          <p v-if="errorMessage" class="form-error" style="margin-top: 1rem">
            {{ errorMessage }}
          </p>
          <p
            v-if="successMessage"
            class="form-success"
            style="margin-top: 1rem"
          >
            {{ successMessage }}
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import Icon from '@/components/ui/Icon.vue';
import { createFiliere } from '@/services/filiereService';

const loading = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

const formData = ref({ nom: '' });
const isFormValid = computed(() => !!formData.value.nom);

const nomError = computed(
  () => !formData.value.nom && formData.value.nom !== undefined
);

const submitForm = async () => {
  errorMessage.value = '';
  successMessage.value = '';
  if (!isFormValid.value) {
    errorMessage.value = 'Veuillez remplir tous les champs obligatoires.';
    return;
  }
  loading.value = true;
  try {
    await createFiliere({ nom: formData.value.nom });
    successMessage.value = 'Filière créée avec succès !';
    setTimeout(() => router.push('/filieres'), 1000);
  } catch (err) {
    errorMessage.value = 'Erreur lors de la création de la filière.';
  } finally {
    loading.value = false;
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
  padding: 2rem;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
}
.card-title {
  color: var(--dark-blue);
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
}
.btn-back {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #f8f9fa;
  color: #666;
  border: 1px solid #ddd;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}
.btn-back:hover {
  background: #e9ecef;
  color: var(--dark-blue);
}
.form {
  max-width: 600px;
}
.form-group {
  margin-bottom: 1.5rem;
}
.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: var(--dark-blue);
  font-weight: 500;
}
.form-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.875rem;
  transition: border-color 0.3s ease;
}
.form-input:focus {
  outline: none;
  border-color: var(--orange);
}
.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid #eee;
}
.btn-secondary {
  background: #f8f9fa;
  color: #666;
  border: 1px solid #ddd;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
}
.btn-secondary:hover {
  background: #e9ecef;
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
.btn-primary:hover:not(:disabled) {
  background-color: #e68616;
}
.btn-primary:disabled {
  background-color: #ffcdd2;
  cursor: not-allowed;
  opacity: 0.6;
}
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
  .form-actions {
    flex-direction: column;
  }
}
</style>
