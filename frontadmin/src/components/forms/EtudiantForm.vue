<template>
  <div class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h3>{{ isEditing ? "Modifier l'étudiant" : 'Ajouter un étudiant' }}</h3>
        <button class="close-btn" @click="closeModal">
          <Icon name="circle-with-cross" :size="20" />
        </button>
      </div>

      <form @submit.prevent="submitForm" class="form">
        <div class="form-group">
          <label for="nom">Nom complet *</label>
          <input
            type="text"
            id="nom"
            v-model="formData.nom"
            required
            class="form-input"
            placeholder="Entrez le nom complet"
          />
        </div>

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

        <div class="form-group">
          <label for="matricule">Matricule *</label>
          <input
            type="text"
            id="matricule"
            v-model="formData.matricule"
            required
            class="form-input"
            placeholder="Mat123456"
          />
        </div>

        <div class="form-group">
          <label for="filiere">Filière *</label>
          <select
            id="filiere"
            v-model="formData.filiere"
            required
            class="form-input"
          >
            <option value="">Sélectionner une filière</option>
            <option value="Licence 1 INFO">Licence 1 INFO</option>
            <option value="Licence 2 INFO">Licence 2 INFO</option>
            <option value="Licence 3 INFO">Licence 3 INFO</option>
            <option value="Licence 1 MI">Licence 1 MI</option>
            <option value="Licence 2 MI">Licence 2 MI</option>
            <option value="Licence 3 MI">Licence 3 MI</option>
            <option value="Master 1 ECO">Master 1 ECO</option>
            <option value="Master 2 ECO">Master 2 ECO</option>
            <option value="Licence 1 MATH">Licence 1 MATH</option>
            <option value="Licence 2 MATH">Licence 2 MATH</option>
            <option value="Licence 3 MATH">Licence 3 MATH</option>
          </select>
        </div>

        <div class="form-group">
          <label for="telephone">Téléphone</label>
          <input
            type="tel"
            id="telephone"
            v-model="formData.telephone"
            class="form-input"
            placeholder="+221 XX XXX XX XX"
          />
        </div>

        <div class="form-group">
          <label for="adresse">Adresse</label>
          <textarea
            id="adresse"
            v-model="formData.adresse"
            class="form-textarea"
            placeholder="Adresse complète"
            rows="3"
          ></textarea>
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
  student: Object,
  isEditing: Boolean,
});

const emit = defineEmits(['close', 'submit']);

const formData = ref({
  nom: '',
  email: '',
  matricule: '',
  filiere: '',
  telephone: '',
  adresse: '',
});

watch(
  () => props.student,
  (newStudent) => {
    if (newStudent && props.isEditing) {
      formData.value = { ...newStudent };
    } else {
      resetForm();
    }
  },
  { immediate: true }
);

const resetForm = () => {
  formData.value = {
    nom: '',
    email: '',
    matricule: '',
    filiere: '',
    telephone: '',
    adresse: '',
  };
};

const closeModal = () => {
  resetForm();
  emit('close');
};

const submitForm = () => {
  emit('submit', { ...formData.value });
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
