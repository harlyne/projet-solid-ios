<template>
  <div class="main-content">
    <AppSidebar />
    <div class="content-area">
      <div class="page-header">
        <h1 class="page-title">Ajouter un Administrateur</h1>
        <p class="page-description">Créer un nouveau compte administrateur</p>
      </div>

      <div class="content-card">
        <div class="card-header">
          <h2 class="card-title">Informations Administrateur</h2>
          <router-link to="/admins" class="btn-back">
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
            <label for="confirmerMotDePasse">Confirmer le mot de passe *</label>
            <input
              type="password"
              id="confirmerMotDePasse"
              v-model="formData.confirmerMotDePasse"
              required
              class="form-input"
              placeholder="Confirmer le mot de passe"
            />
            <p v-if="passwordMismatch" class="form-error">
              Les mots de passe ne correspondent pas
            </p>
          </div>

          <div class="form-actions">
            <router-link to="/admins" class="btn-secondary">
              Annuler
            </router-link>
            <button type="submit" class="btn-primary" :disabled="!isFormValid">
              Créer l'administrateur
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
import { createAdmin } from '@/services/adminService';
import './admin.css';

const router = useRouter();

const formData = ref({
  nom: '',
  prenom: '',
  email: '',
  matricule: '',
  password: '',
  confirmerMotDePasse: '',
});

// Computed pour vérifier si les mots de passe correspondent
const passwordMismatch = computed(() => {
  return (
    formData.value.password &&
    formData.value.confirmerMotDePasse &&
    formData.value.password !== formData.value.confirmerMotDePasse
  );
});

// Computed pour vérifier si le formulaire est valide
const isFormValid = computed(() => {
  return (
    formData.value.nom &&
    formData.value.prenom &&
    formData.value.email &&
    formData.value.matricule &&
    formData.value.password &&
    formData.value.confirmerMotDePasse &&
    formData.value.password === formData.value.confirmerMotDePasse &&
    formData.value.password.length >= 6
  );
});

const submitForm = async () => {
  if (!isFormValid.value) {
    return;
  }

  try {
    const adminPayload = {
      nom: formData.value.nom,
      prenom: formData.value.prenom,
      email: formData.value.email,
      matricule: formData.value.matricule,
      password: formData.value.password,
    };
    await createAdmin(adminPayload);
    router.push('/admins');
  } catch (error) {
    console.error("Erreur lors de la création de l'administrateur:", error);
    // TODO: Afficher une notification d'erreur
  }
};
</script>
