<template>
  <div class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h3>{{ isEditing ? 'Modifier le vigile' : 'Ajouter un vigile' }}</h3>
        <button class="close-btn" @click="closeModal">
          <Icon name="circle-with-cross" :size="20" />
        </button>
      </div>
      <form @submit.prevent="submitForm" class="form">
        <div class="form-group">
          <label for="nom">Nom *</label>
          <input
            type="text"
            id="nom"
            v-model="formData.nom"
            required
            class="form-input"
            placeholder="Nom"
          />
        </div>
        <div class="form-group">
          <label for="prenom">Prénom *</label>
          <input
            type="text"
            id="prenom"
            v-model="formData.prenom"
            required
            class="form-input"
            placeholder="Prénom"
          />
        </div>
        <div class="form-group">
          <label for="email">Email *</label>
          <input
            type="email"
            id="email"
            v-model="formData.email"
            required
            :readonly="isEditing"
            :class="['form-input', { readonly: isEditing }]"
            placeholder="email@ism.edu.sn"
          />
        </div>
        <!-- Champ téléphone supprimé car non présent dans le backend -->
        <div class="form-group">
          <label for="matricule">Matricule *</label>
          <input
            type="text"
            id="matricule"
            v-model="formData.matricule"
            required
            class="form-input"
            :readonly="isEditing"
            :class="['form-input', { readonly: isEditing }]"
            placeholder="Matricule"
          />
        </div>
        <div class="form-group" v-if="isEditing">
          <label for="password">Nouveau mot de passe</label>
          <input
            type="password"
            id="password"
            v-model="formData.password"
            class="form-input"
            placeholder="Laisser vide pour ne pas changer"
          />
        </div>
        <div class="form-group" v-if="!isEditing">
          <label for="password">Mot de passe *</label>
          <input
            type="password"
            id="password"
            v-model="formData.password"
            required
            class="form-input"
            placeholder="Mot de passe"
          />
        </div>
        <div class="form-group" v-if="!isEditing">
          <label for="confirmPassword">Confirmer le mot de passe *</label>
          <input
            type="password"
            id="confirmPassword"
            v-model="formData.confirmPassword"
            required
            class="form-input"
            placeholder="Confirmer le mot de passe"
          />
        </div>
        <div class="form-actions">
          <button type="button" @click="closeModal" class="btn-secondary">
            Annuler
          </button>
          <button type="submit" class="btn-primary">
            {{ isEditing ? 'Modifier' : 'Ajouter' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import Icon from '@/components/ui/Icon.vue';

const props = defineProps({
  isOpen: Boolean,
  vigile: Object,
  isEditing: Boolean,
});

const emit = defineEmits(['close', 'submit']);

const resetForm = () => {
  formData.value = {
    nom: '',
    prenom: '',
    email: '',
    matricule: '',
    // telephone: '',
    password: '',
    confirmPassword: '',
  };
};

const formData = ref({
  nom: '',
  prenom: '',
  email: '',
  matricule: '',
  // telephone: '',
  password: '',
  confirmPassword: '',
});

watch(
  () => props.vigile,
  (newVigile) => {
    if (newVigile && props.isEditing) {
      formData.value = {
        ...newVigile,
        password: '', // champ vide par défaut en édition
        joursService: newVigile.joursService || [],
      };
    } else {
      resetForm();
    }
  },
  { immediate: true }
);

const closeModal = () => {
  resetForm();
  emit('close');
};

const submitForm = () => {
  if (
    !formData.value.nom ||
    !formData.value.prenom ||
    !formData.value.email ||
    !formData.value.matricule ||
    (!props.isEditing &&
      (!formData.value.password || !formData.value.confirmPassword))
  ) {
    alert('Veuillez remplir tous les champs obligatoires.');
    return;
  }
  if (
    !props.isEditing &&
    formData.value.password !== formData.value.confirmPassword
  ) {
    alert('Les mots de passe ne correspondent pas');
    return;
  }
  const submitData = { ...formData.value };
  delete submitData.confirmPassword;
  if (props.isEditing && !submitData.password) {
    delete submitData.password; // n'envoie pas le champ si vide
  }
  emit('submit', submitData);
  closeModal();
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 12px;
  width: 90%;
  max-width: 700px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #eee;
}

.modal-header h3 {
  margin: 0;
  color: var(--dark-blue);
  font-size: 1.25rem;
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
  color: #666;
}

.close-btn:hover {
  color: var(--red);
}

.form {
  padding: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: var(--dark-blue);
  font-weight: 500;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.875rem;
  transition: border-color 0.3s ease;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--orange);
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

.checkbox-group {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.checkbox-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 400;
  cursor: pointer;
}

.checkbox-item input[type='checkbox'] {
  width: auto;
  margin: 0;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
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

.btn-primary:hover {
  background-color: #e68616;
}

/* Mobile responsive */
@media (max-width: 768px) {
  .modal-content {
    width: 95%;
    margin: 1rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .checkbox-group {
    grid-template-columns: repeat(2, 1fr);
  }

  .form-actions {
    flex-direction: column;
  }
}
</style>
