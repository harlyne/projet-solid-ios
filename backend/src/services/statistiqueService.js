const pool = require('../../config/db');
const AbsenceStatusEnum = require('../utils/absenceStatusEnum');
const JustificationStatusEnum = require('../utils/justificationStatusEnum');

const StatistiqueService = {
  // Statistiques globales pour l'admin
  getGlobalStats: async () => {
    // Utilisation de async/await pour un code plus propre et lisible
    try {
      const absenceQuery = `
        SELECT 
          SUM(statut = ?) AS absences,
          SUM(statut = ?) AS retards,
          SUM(statut = ?) AS presences
        FROM absences`;
      const absenceParams = [
        AbsenceStatusEnum.ABSENT,
        AbsenceStatusEnum.RETARD,
        AbsenceStatusEnum.PRESENT,
      ];
      const [absenceRows] = await pool.query(absenceQuery, absenceParams);
      console.log('DEBUG absenceRows[0] (stats globales):', absenceRows[0]);

      const justificationQuery = `
        SELECT 
          SUM(statut = ?) AS justif_en_attente,
          SUM(statut = ?) AS justif_valide,
          SUM(statut = ?) AS justif_refuse,
          COUNT(*) AS justifications
        FROM justifications`;
      const justificationParams = [
        JustificationStatusEnum.EN_ATTENTE,
        JustificationStatusEnum.VALIDE,
        JustificationStatusEnum.REFUSE,
      ];
      const [justificationRows] = await pool.query(
        justificationQuery,
        justificationParams
      );

      // Fusionner les résultats des deux requêtes
      return { ...absenceRows[0], ...justificationRows[0] };
    } catch (err) {
      // Propage l'erreur pour que le contrôleur puisse la gérer
      throw err;
    }
  },

  // Statistiques pour un étudiant
  getEtudiantStats: async (etudiant_id) => {
    try {
      const query = `
        SELECT 
          SUM(statut = ?) AS absences,
          SUM(statut = ?) AS retards,
          SUM(statut = ?) AS presences
        FROM absences WHERE etudiant_id = ?`;
      const params = [
        AbsenceStatusEnum.ABSENT,
        AbsenceStatusEnum.RETARD,
        AbsenceStatusEnum.PRESENT,
        etudiant_id,
      ];
      const [rows] = await pool.query(query, params);
      return rows[0];
    } catch (err) {
      throw err;
    }
  },

  // Statistiques pour un vigile (exemple : nombre de pointages réalisés)
  // Modifié pour utiliser vigile_id, ce qui est plus robuste que nom_vigile
  getVigileStats: async (vigile_id) => {
    try {
      const query = `
        SELECT 
          SUM(statut = ?) AS absences_enregistrees,
          SUM(statut = ?) AS retards_enregistres,
          SUM(statut = ?) AS presences_enregistrees,
          COUNT(*) AS total_pointages
        FROM absences WHERE vigile_id = ?`;
      const params = [
        AbsenceStatusEnum.ABSENT,
        AbsenceStatusEnum.RETARD,
        AbsenceStatusEnum.PRESENT,
        vigile_id,
      ];
      const [rows] = await pool.query(query, params);
      return rows[0];
    } catch (err) {
      throw err;
    }
  },
};

module.exports = StatistiqueService;

// Ajout : Statistiques hebdomadaires groupées par jour
StatistiqueService.getWeeklyStats = async () => {
  try {
    // On suppose que la colonne "date" existe dans la table absences
    const query = `
      SELECT 
        DAYOFWEEK(date) AS dayOfWeek,
        SUM(statut = ?) AS absences,
        SUM(statut = ?) AS retards,
        SUM(statut = ?) AS presences
      FROM absences
      WHERE YEARWEEK(date, 1) = YEARWEEK(CURDATE(), 1)
      GROUP BY dayOfWeek
      ORDER BY dayOfWeek
    `;
    const params = [
      AbsenceStatusEnum.ABSENT,
      AbsenceStatusEnum.RETARD,
      AbsenceStatusEnum.PRESENT,
    ];
    const [rows] = await pool.query(query, params);
    return rows;
  } catch (err) {
    throw err;
  }
};
