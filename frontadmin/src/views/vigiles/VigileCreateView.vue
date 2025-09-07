<template>
  <div class="main-content">
    <AppSidebar />
    <div class="content-area">
      <div class="page-header">
        <h1 class="page-title">Ajouter un Vigile</h1>
        <p class="page-description">Créer un nouveau compte vigile</p>
      </div>
      <div class="content-card">
        <div class="card-header">
          <h2 class="card-title">Informations Vigile</h2>
          <router-link to="/vigiles" class="btn-back">
            <Icon name="arrow-left" :size="16" />
            <span>Retour à la liste</span>
          </router-link>
        </div>
        <form @submit.prevent="submitForm" class="form">
          <!-- Nom -->
          <div class="form-group">
            <label for="nom">Nom *</label>
            <input
              type="text"
              id="nom"
              v-model="formData.nom"
              required
              class="form-input"
              placeholder="Entrez le nom"
            />
          </div>
          <!-- Prénom -->
          <div class="form-group">
            <label for="prenom">Prénom *</label>
            <input
              type="text"
              id="prenom"
              v-model="formData.prenom"
              required
              class="form-input"
              placeholder="Entrez le prénom"
            />
          </div>
          <!-- Email -->
          <div class="form-group">
            <label for="email">Email *</label>
            <input
              type="email"
              id="email"
              v-model="formData.email"
              required
              class="form-input"
              placeholder="exemple@ism.edu.sn"
            />
          </div>
          <!-- Matricule -->
          <div class="form-group">
            <label for="matricule">Matricule *</label>
            <input
              type="text"
              id="matricule"
              v-model="formData.matricule"
              required
              class="form-input"
              placeholder="Entrez le matricule"
            />
          </div>
          <!-- Mot de passe -->
          <div class="form-group">
            <label for="password">Mot de passe *</label>
            <input
              type="password"
              id="password"
              v-model="formData.password"
              required
              class="form-input"
              placeholder="Mot de passe sécurisé"
              minlength="6"
            />
            <p class="form-help">Minimum 6 caractères</p>
          </div>
          <!-- Confirmation mot de passe -->
          <div class="form-group">
            <label for="confirmerPassword">Confirmer le mot de passe *</label>
            <input
              type="password"
              id="confirmerPassword"
              v-model="formData.confirmerPassword"
              required
              class="form-input"
              placeholder="Confirmer le mot de passe"
            />
            <p v-if="passwordMismatch" class="form-error">
              Les mots de passe ne correspondent pas
            </p>
          </div>
          <div class="form-actions">
            <router-link to="/vigiles" class="btn-secondary">
              Annuler
            </router-link>
            <button type="submit" class="btn-primary" :disabled="!isFormValid">
              Créer le vigile
            </button>
          </div>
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
import { createVigile } from '@/services/vigileService';

const router = useRouter();

const formData = ref({
  nom: '',
  prenom: '',
  email: '',
  matricule: '',
  password: '',
  confirmerPassword: '',
});

const passwordMismatch = computed(() => {
  return (
    formData.value.password &&
    formData.value.confirmerPassword &&
    formData.value.password !== formData.value.confirmerPassword
  );
});

const isFormValid = computed(() => {
  return (
    formData.value.nom &&
    formData.value.prenom &&
    formData.value.email &&
    formData.value.matricule &&
    formData.value.password &&
    formData.value.confirmerPassword &&
    formData.value.password === formData.value.confirmerPassword &&
    formData.value.password.length >= 6
  );
});

const submitForm = async () => {
  if (!isFormValid.value) return;
  try {
    const vigilePayload = {
      nom: formData.value.nom,
      prenom: formData.value.prenom,
      email: formData.value.email,
      matricule: formData.value.matricule,
      password: formData.value.password,
    };
    await createVigile(vigilePayload);
    router.push('/vigiles');
  } catch (error) {
    console.error('Erreur lors de la création du vigile:', error);
    // TODO: Afficher une notification d'erreur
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

.form-help {
  font-size: 0.75rem;
  color: #666;
  margin: 0.25rem 0 0 0;
}

.form-error {
  font-size: 0.75rem;
  color: var(--red);
  margin: 0.25rem 0 0 0;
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
