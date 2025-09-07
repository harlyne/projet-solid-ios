<template>
  <div class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h3>
          {{
            isEditing
              ? "Modifier l'administrateur"
              : 'Ajouter un administrateur'
          }}
        </h3>
        <button class="close-btn" @click="closeModal">
          <Icon name="circle-with-cross" :size="20" />
        </button>
      </div>

      <form @submit.prevent="submitForm" class="form">
        <!-- ID de l'administrateur (non modifiable en édition) -->
        <div class="form-group" v-if="isEditing">
          <label for="id">ID Administrateur</label>
          <input
            type="text"
            id="id"
            v-model="formData.id"
            readonly
            class="form-input readonly"
          />
        </div>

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
            placeholder="exemple@email.com"
          />
        </div>

        <!-- Matricule (lecture seule) -->
        <div class="form-group">
          <label for="matricule">Matricule *</label>
          <input
            type="text"
            id="matricule"
            v-model="formData.matricule"
            required
            class="form-input readonly"
            readonly
            placeholder="Matricule généré ou saisi"
          />
        </div>

        <!-- Mot de passe (création uniquement) -->
        <div class="form-group" v-if="!isEditing">
          <label for="password">Mot de passe *</label>
          <input
            type="password"
            id="password"
            v-model="formData.password"
            :required="!isEditing"
            class="form-input"
            placeholder="Mot de passe sécurisé"
          />
        </div>

        <div class="form-group" v-if="!isEditing">
          <label for="confirmPassword">Confirmer le mot de passe *</label>
          <input
            type="password"
            id="confirmPassword"
            v-model="formData.confirmPassword"
            :required="!isEditing"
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
  admin: Object,
  isEditing: Boolean,
});

const emit = defineEmits(['close', 'submit']);

const formData = ref({
  id: '',
  nom: '',
  prenom: '',
  email: '',
  matricule: '',
  password: '',
  confirmPassword: '',
});

watch(
  () => props.admin,
  (newAdmin) => {
    if (newAdmin && props.isEditing) {
      formData.value = {
        ...newAdmin,
        password: '',
        confirmPassword: '',
      };
    } else {
      resetForm();
    }
  },
  { immediate: true }
);

const resetForm = () => {
  formData.value = {
    id: '',
    nom: '',
    prenom: '',
    email: '',
    matricule: '',
    password: '',
    confirmPassword: '',
  };
};

const closeModal = () => {
  resetForm();
  emit('close');
};

const submitForm = () => {
  if (
    !props.isEditing &&
    formData.value.password !== formData.value.confirmPassword
  ) {
    alert('Les mots de passe ne correspondent pas');
    return;
  }

  const submitData = { ...formData.value };
  delete submitData.confirmPassword;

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
  max-width: 500px;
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

.form-input.readonly {
  background-color: #f8f9fa;
  color: #666;
  cursor: not-allowed;
  border-color: #e9ecef;
}

.form-input.readonly:focus {
  border-color: #e9ecef;
  box-shadow: none;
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

  .form-actions {
    flex-direction: column;
  }
}
</style>
