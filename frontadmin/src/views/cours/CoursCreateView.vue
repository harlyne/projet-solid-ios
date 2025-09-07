<template>
  <div class="main-content">
    <AppSidebar />
    <div class="content-area">
      <div class="page-header">
        <div class="header-left">
          <h1 class="page-title">Ajouter un cours</h1>
          <p class="page-description">Créer un nouveau cours</p>
        </div>
        <div class="header-actions">
          <router-link to="/cours" class="btn-secondary">
            <Icon name="circle-with-cross" :size="16" />
            Retour à la liste
          </router-link>
        </div>
      </div>

      <div class="content-card">
        <div class="form-header">
          <h3>Informations du cours</h3>
          <p>Remplissez les informations du nouveau cours</p>
        </div>

        <form @submit.prevent="handleSubmit" class="cours-form">
          <div class="form-group">
            <label for="nom">Nom du cours *</label>
            <input
              type="text"
              id="nom"
              v-model="formData.nom"
              required
              class="form-input"
              placeholder="Ex: Mathématiques Appliquées"
              @input="generateCodeFromName"
            />
          </div>

          <div class="form-group">
            <label for="code">Code du cours *</label>
            <input
              type="text"
              id="code"
              v-model="formData.code"
              required
              readonly
              class="form-input readonly"
              placeholder="Code généré automatiquement"
            />
            <small class="field-note"
              >Le code sera généré automatiquement à partir du nom</small
            >
          </div>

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

          <div class="form-group">
            <label for="jour">Jour de la semaine *</label>
            <select
              id="jour"
              v-model="formData.jour"
              required
              class="form-input"
            >
              <option value="">Sélectionner un jour</option>
              <option value="Lundi">Lundi</option>
              <option value="Mardi">Mardi</option>
              <option value="Mercredi">Mercredi</option>
              <option value="Jeudi">Jeudi</option>
              <option value="Vendredi">Vendredi</option>
              <option value="Samedi">Samedi</option>
            </select>
          </div>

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
            <router-link to="/cours" class="btn-secondary">
              Annuler
            </router-link>
            <button type="submit" class="btn-primary">Ajouter le cours</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import Icon from '@/components/ui/Icon.vue';

const router = useRouter();

const formData = ref({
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

// Génération automatique du code du cours basé sur le nom
const generateCodeFromName = () => {
  if (formData.value.nom) {
    const nom = formData.value.nom.trim();
    if (nom) {
      // Prendre les premières lettres de chaque mot + nombre aléatoire
      const words = nom.toUpperCase().split(' ');
      let code = '';

      // Prendre les 2 premières lettres de chaque mot (max 3 mots)
      words.slice(0, 3).forEach((word) => {
        if (word.length > 0) {
          code += word.substring(0, 2);
        }
      });

      // Ajouter un nombre à 3 chiffres
      const randomNum = Math.floor(Math.random() * 900) + 100;
      code += randomNum;

      formData.value.code = code;
    }
  }
};

const handleSubmit = async () => {
  try {
    // TODO: Faire l'appel API pour créer le cours
    console.log('Création du cours:', formData.value);

    // Simulation d'appel API
    // const response = await coursService.create(formData.value);

    // Redirection après succès
    router.push('/cours');
  } catch (error) {
    console.error('Erreur lors de la création du cours:', error);
    // TODO: Gérer l'affichage des erreurs
  }
};
</script>

<style scoped>
.main-content {
  display: flex;
  min-height: 100vh;
  background-color: #f8f9fa;
}

.content-area {
  flex: 1;
  padding: 2rem;
  margin-left: 250px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
}

.header-left h1 {
  color: var(--dark-blue);
  font-size: 1.875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.page-description {
  color: #666;
  font-size: 0.875rem;
  margin: 0;
}

.btn-secondary {
  background: #f8f9fa;
  color: #666;
  border: 1px solid #ddd;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-weight: 500;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: #e9ecef;
}

.content-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.form-header {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
}

.form-header h3 {
  color: var(--dark-blue);
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.form-header p {
  color: #666;
  font-size: 0.875rem;
  margin: 0;
}

.cours-form {
  max-width: 600px;
  margin: 0 auto;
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

.field-note {
  display: block;
  margin-top: 0.25rem;
  font-size: 0.75rem;
  color: #666;
  font-style: italic;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #eee;
}

.btn-primary {
  background-color: var(--orange);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-primary:hover {
  background-color: #e68616;
}

/* Mobile responsive */
@media (max-width: 768px) {
  .content-area {
    margin-left: 0;
    padding: 1rem;
  }

  .page-header {
    flex-direction: column;
    gap: 1rem;
  }

  .content-card {
    padding: 1.5rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .btn-secondary,
  .btn-primary {
    width: 100%;
    justify-content: center;
  }
}
</style>
