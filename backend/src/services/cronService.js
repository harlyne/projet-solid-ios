const cron = require('node-cron');
const absenceService = require('./absenceService');
const coursService = require('./coursService');

class CronService {
  // Vérifie les absences automatiquement toutes les heures
  static startAbsenceCheck() {
    cron.schedule('0 * * * *', async () => {
      console.log('Vérification automatique des absences...');
      
      try {
        // Récupérer tous les cours en cours ou récemment terminés
        const coursEnCours = await coursService.getCoursActifs();
        
        for (const cours of coursEnCours) {
          await this.processAbsencesPourCours(cours);
        }
      } catch (error) {
        console.error('Erreur lors de la vérification des absences:', error);
      }
    });
  }

  static async processAbsencesPourCours(cours) {
    const maintenant = new Date();
    
    // Convertir les heures du cours en objets Date pour une comparaison correcte
    const aujourdhui = cours.date; // Format YYYY-MM-DD depuis la DB
    const heureDebutCours = new Date(`${aujourdhui}T${cours.heure_debut}`);
    const heureFinCours = new Date(`${aujourdhui}T${cours.heure_fin}`);
    const heureRetardLimit = new Date(heureDebutCours.getTime() + 30 * 60 * 1000); // +30 min

    console.log(`Traitement cours ${cours.id} - ${cours.nom}:`, {
      maintenant: maintenant.toLocaleString(),
      heureDebut: heureDebutCours.toLocaleString(),
      heureFin: heureFinCours.toLocaleString(),
      heureRetardLimit: heureRetardLimit.toLocaleString()
    });

    // Si le cours est terminé, marquer les absents
    if (maintenant > heureFinCours) {
      console.log(`Cours ${cours.id} terminé, marquage des absents...`);
      await absenceService.marquerAbsentsAutomatiquement(cours.id);
    }

    // Marquer les retards pour les pointages effectués après la limite
    if (maintenant > heureRetardLimit && maintenant <= heureFinCours) {
      console.log(`Cours ${cours.id} en cours, vérification des retards...`);
      await absenceService.marquerRetardsAutomatiquement(cours.id, heureRetardLimit);
    }
  }

  // Génère des statistiques quotidiennes
  static startDailyStats() {
    cron.schedule('0 0 * * *', async () => {
      console.log('Génération des statistiques quotidiennes...');
      // Logique pour calculer les stats du jour précédent
    });
  }
}

module.exports = CronService;
