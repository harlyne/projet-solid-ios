<template>
  <div class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h3>{{ isEditing ? 'Modifier la filière' : 'Ajouter une filière' }}</h3>
        <button class="close-btn" @click="closeModal">
          <Icon name="circle-with-cross" :size="20" />
        </button>
      </div>
      <form @submit.prevent="submitForm" class="form">
        <div class="form-group">
          <label for="nom">Nom de la filière *</label>
          <input
            type="text"
            id="nom"
            v-model="formData.nom"
            required
            class="form-input"
            placeholder="Entrez le nom de la filière"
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
  filiere: Object,
  isEditing: Boolean,
});
const emit = defineEmits(['close', 'submit']);

const formData = ref({ nom: '' });

watch(
  () => props.filiere,
  (newFiliere) => {
    if (newFiliere && props.isEditing) {
      formData.value = { ...newFiliere };
    } else {
      resetForm();
    }
  },
  { immediate: true }
);

const resetForm = () => {
  formData.value = { nom: '' };
};

const closeModal = () => {
  resetForm();
  emit('close');
};

const submitForm = () => {
  if (!formData.value.nom) {
    alert('Le nom est requis');
    return;
  }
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
</style>
