<template>
  <div class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h3>Modifier le cours</h3>
        <button class="close-btn" @click="closeModal">
          <Icon name="circle-with-cross" :size="20" />
        </button>
      </div>

      <form @submit.prevent="submitForm" class="form">
        <!-- ID du cours (non modifiable) -->
        <div class="form-group">
          <label for="id">ID du cours</label>
          <input
            type="text"
            id="id"
            v-model="formData.id"
            readonly
            class="form-input readonly"
          />
        </div>

        <!-- Nom du cours (non modifiable) -->
        <div class="form-group">
          <label for="nom">Nom du cours</label>
          <input
            type="text"
            id="nom"
            v-model="formData.nom"
            readonly
            class="form-input readonly"
          />
        </div>

        <!-- Code du cours (non modifiable) -->
        <div class="form-group">
          <label for="code">Code du cours</label>
          <input
            type="text"
            id="code"
            v-model="formData.code"
            readonly
            class="form-input readonly"
          />
        </div>

        <!-- Professeur (modifiable) -->
        <div class="form-group">
          <label for="professeur">Professeur *</label>
          <input
            type="text"
            id="professeur"
            v-model="formData.professeur"
            required
            class="form-input"
            placeholder="Nom du professeur"
          />
        </div>

        <!-- Filière (modifiable) -->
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

        <!-- Horaires (modifiables) -->
        <div class="form-row">
          <div class="form-group">
            <label for="heureDebut">Heure de début *</label>
            <input
              type="time"
              id="heureDebut"
              v-model="formData.heureDebut"
              required
              class="form-input"
            />
          </div>

          <div class="form-group">
            <label for="heureFin">Heure de fin *</label>
            <input
              type="time"
              id="heureFin"
              v-model="formData.heureFin"
              required
              class="form-input"
            />
          </div>
        </div>

        <!-- Jour (modifiable) -->
        <div class="form-group">
          <label for="jour">Jour de la semaine *</label>
          <select id="jour" v-model="formData.jour" required class="form-input">
            <option value="">Sélectionner un jour</option>
            <option value="Lundi">Lundi</option>
            <option value="Mardi">Mardi</option>
            <option value="Mercredi">Mercredi</option>
            <option value="Jeudi">Jeudi</option>
            <option value="Vendredi">Vendredi</option>
            <option value="Samedi">Samedi</option>
          </select>
        </div>

        <!-- Salle (modifiable) -->
        <div class="form-group">
          <label for="salle">Salle</label>
          <input
            type="text"
            id="salle"
            v-model="formData.salle"
            class="form-input"
            placeholder="Ex: Amphi A, Salle 101"
          />
        </div>

        <!-- Description (modifiable) -->
        <div class="form-group">
          <label for="description">Description</label>
          <textarea
            id="description"
            v-model="formData.description"
            class="form-textarea"
            placeholder="Description du cours"
            rows="3"
          ></textarea>
        </div>

        <div class="form-actions">
          <button type="button" @click="closeModal" class="btn-secondary">
            Annuler
          </button>
          <button type="submit" class="btn-primary">Modifier</button>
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
  cours: Object,
  isEditing: Boolean,
});

const emit = defineEmits(['close', 'submit']);

const formData = ref({
  id: '',
  nom: '',
  code: '',
  professeur: '',
  filiere: '',
  heureDebut: '',
  heureFin: '',
  jour: '',
  salle: '',
  description: '',
});

watch(
  () => props.cours,
  (newCours) => {
    if (newCours) {
      formData.value = { ...newCours };
    }
  },
  { immediate: true }
);

const closeModal = () => {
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
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 12px;
  width: 90%;
  max-width: 600px;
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

@media (max-width: 768px) {
  .modal-content {
    width: 95%;
    margin: 1rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .form-actions {
    flex-direction: column;
  }
}
</style>
