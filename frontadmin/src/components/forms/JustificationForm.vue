<template>
  <div class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h3>
          {{
            isEditing
              ? 'Modifier la justification'
              : 'Ajouter une justification'
          }}
        </h3>
        <button class="close-btn" @click="closeModal">
          <Icon name="circle-with-cross" :size="20" />
        </button>
      </div>

      <form @submit.prevent="submitForm" class="form">
        <div class="form-group" v-if="absenceInfo">
          <label class="info-label">Informations sur l'absence</label>
          <div class="absence-info">
            <div class="info-item">
              <span class="info-label">Étudiant:</span>
              <span class="info-value">{{ absenceInfo.etudiant }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Cours:</span>
              <span class="info-value">{{ absenceInfo.cours }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Date:</span>
              <span class="info-value">{{ absenceInfo.date }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Heure:</span>
              <span class="info-value">{{ absenceInfo.heure }}</span>
            </div>
          </div>
        </div>

        <div class="form-group">
          <label for="typeJustification">Type de justification *</label>
          <select
            id="typeJustification"
            v-model="formData.typeJustification"
            required
            class="form-input"
          >
            <option value="">Sélectionner un type</option>
            <option value="Maladie">Maladie</option>
            <option value="Urgence familiale">Urgence familiale</option>
            <option value="Convocation administrative">
              Convocation administrative
            </option>
            <option value="Problème de transport">Problème de transport</option>
            <option value="Autre">Autre</option>
          </select>
        </div>

        <div class="form-group">
          <label for="dateJustification">Date de la justification *</label>
          <input
            type="date"
            id="dateJustification"
            v-model="formData.dateJustification"
            required
            class="form-input"
          />
        </div>

        <div class="form-group">
          <label for="justification">Justification détaillée *</label>
          <textarea
            id="justification"
            v-model="formData.justification"
            required
            class="form-textarea"
            placeholder="Veuillez expliquer en détail les raisons de votre absence..."
            rows="8"
            maxlength="1000"
          ></textarea>
          <div class="char-count">
            {{ formData.justification.length }}/1000 caractères
          </div>
        </div>

        <div class="form-group">
          <label for="documentJustificatif">Document justificatif</label>
          <div class="file-upload-area">
            <input
              type="file"
              id="documentJustificatif"
              @change="handleFileUpload"
              class="file-input"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
            />
            <div class="file-upload-label">
              <Icon name="circle-with-cross" :size="24" />
              <span>Cliquez pour ajouter un document (optionnel)</span>
              <small>PDF, Images ou Documents Word acceptés (max 5MB)</small>
            </div>
          </div>
          <div v-if="formData.documentJustificatif" class="uploaded-file">
            <span>{{ formData.documentJustificatif.name }}</span>
            <button type="button" @click="removeFile" class="remove-file-btn">
              <Icon name="circle-with-cross" :size="16" />
            </button>
          </div>
        </div>

        <div class="form-group">
          <label for="contactUrgence">Contact d'urgence (si applicable)</label>
          <input
            type="tel"
            id="contactUrgence"
            v-model="formData.contactUrgence"
            class="form-input"
            placeholder="Numéro de téléphone"
          />
        </div>

        <div class="form-group">
          <div class="checkbox-item">
            <input
              type="checkbox"
              id="declarationVeracite"
              v-model="formData.declarationVeracite"
              required
            />
            <label for="declarationVeracite">
              Je déclare sur l'honneur que les informations fournies sont
              exactes et véridiques *
            </label>
          </div>
        </div>

        <div class="form-actions">
          <button type="button" @click="closeModal" class="btn-secondary">
            Annuler
          </button>
          <button
            type="submit"
            class="btn-primary"
            :disabled="!formData.declarationVeracite"
          >
            {{ isEditing ? 'Modifier' : 'Soumettre la justification' }}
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
  justification: Object,
  isEditing: Boolean,
  absenceInfo: Object, // Informations sur l'absence à justifier
});

const emit = defineEmits(['close', 'submit']);

const formData = ref({
  typeJustification: '',
  dateJustification: '',
  justification: '',
  documentJustificatif: null,
  contactUrgence: '',
  declarationVeracite: false,
});

watch(
  () => props.justification,
  (newJustification) => {
    if (newJustification && props.isEditing) {
      formData.value = { ...newJustification };
    } else {
      resetForm();
    }
  },
  { immediate: true }
);

const resetForm = () => {
  formData.value = {
    typeJustification: '',
    dateJustification: '',
    justification: '',
    documentJustificatif: null,
    contactUrgence: '',
    declarationVeracite: false,
  };
};

const handleFileUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    // Vérifier la taille du fichier (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      alert('Le fichier est trop volumineux. Taille maximale autorisée : 5MB');
      return;
    }
    formData.value.documentJustificatif = file;
  }
};

const removeFile = () => {
  formData.value.documentJustificatif = null;
  document.getElementById('documentJustificatif').value = '';
};

const closeModal = () => {
  resetForm();
  emit('close');
};

const submitForm = () => {
  if (formData.value.justification.trim().length < 20) {
    alert('La justification doit contenir au moins 20 caractères');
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

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: var(--dark-blue);
  font-weight: 500;
}

.absence-info {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 1rem;
  margin-top: 0.5rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.info-item:last-child {
  margin-bottom: 0;
}

.info-label {
  font-weight: 500;
  color: var(--dark-blue);
}

.info-value {
  color: #666;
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
  min-height: 120px;
}

.char-count {
  text-align: right;
  font-size: 0.75rem;
  color: #666;
  margin-top: 0.25rem;
}

.file-upload-area {
  position: relative;
  border: 2px dashed #ddd;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  transition: border-color 0.3s ease;
}

.file-upload-area:hover {
  border-color: var(--orange);
}

.file-input {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.file-upload-label {
  pointer-events: none;
  color: #666;
}

.file-upload-label span {
  display: block;
  margin: 0.5rem 0;
  font-weight: 500;
}

.file-upload-label small {
  color: #999;
  font-size: 0.75rem;
}

.uploaded-file {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 6px;
  padding: 0.75rem;
  margin-top: 0.5rem;
}

.remove-file-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--red);
  padding: 0.25rem;
}

.checkbox-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.checkbox-item input[type='checkbox'] {
  width: auto;
  margin: 0;
  margin-top: 0.25rem;
}

.checkbox-item label {
  font-weight: 400;
  cursor: pointer;
  line-height: 1.4;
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

.btn-primary:hover:not(:disabled) {
  background-color: #e68616;
}

.btn-primary:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

/* Mobile responsive */
@media (max-width: 768px) {
  .modal-content {
    width: 95%;
    margin: 1rem;
  }

  .info-item {
    flex-direction: column;
    gap: 0.25rem;
  }

  .form-actions {
    flex-direction: column;
  }
}
</style>
