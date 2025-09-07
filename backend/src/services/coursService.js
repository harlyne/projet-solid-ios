const pool = require('../../config/db');
const AbsenceStatusEnum = require('../utils/absenceStatusEnum');

const CoursService = {
  getAll: async () => {
    const [results] = await pool.query(
      `SELECT c.id, c.nom, c.date, c.heure_debut, c.heure_fin, c.filiere_id, f.nom AS filiere_nom 
       FROM cours c 
       LEFT JOIN filieres f ON c.filiere_id = f.id`
    );
    return results;
  },

  getById: async (id) => {
    const [results] = await pool.query(
      `SELECT c.id, c.nom, c.date, c.heure_debut, c.heure_fin, c.filiere_id, f.nom AS filiere_nom 
       FROM cours c 
       LEFT JOIN filieres f ON c.filiere_id = f.id 
       WHERE c.id = ?`,
      [id]
    );
    return results[0];
  },

  search: async (params) => {
    const { nom, filiere_id } = params;
    let sql = `SELECT c.id, c.nom, c.date, c.heure_debut, c.heure_fin, c.filiere_id, f.nom AS filiere_nom 
               FROM cours c 
               LEFT JOIN filieres f ON c.filiere_id = f.id 
               WHERE 1=1`;
    const queryParams = [];
    if (nom) {
      sql += ' AND c.nom LIKE ?';
      queryParams.push(`%${nom}%`);
    }
    if (filiere_id) {
      sql += ' AND c.filiere_id = ?';
      queryParams.push(filiere_id);
    }
    const [results] = await pool.query(sql, queryParams);
    return results;
  },

  create: async (cours) => {
    const { nom, date, heure_debut, heure_fin, filiere_id } = cours;
    const [result] = await pool.query(
      'INSERT INTO cours (nom, date, heure_debut, heure_fin, filiere_id) VALUES (?, ?, ?, ?, ?)',
      [nom, date, heure_debut, heure_fin, filiere_id]
    );
    return { id: result.insertId, ...cours };
  },

  update: async (id, cours) => {
    const { nom, date, heure_debut, heure_fin, filiere_id } = cours;
    await pool.query(
      'UPDATE cours SET nom=?, date=?, heure_debut=?, heure_fin=?, filiere_id=? WHERE id=?',
      [nom, date, heure_debut, heure_fin, filiere_id, id]
    );
  },

  delete: async (id) => {
    await pool.query('DELETE FROM cours WHERE id=?', [id]);
  },

  startSession: async (courseId) => {
    // 1. Récupérer les détails du cours, y compris sa date spécifique
    const [courses] = await pool.query(
      'SELECT filiere_id, nom, date FROM cours WHERE id = ?',
      [courseId]
    );
    if (courses.length === 0) {
      const err = new Error('Cours non trouvé.');
      err.status = 404;
      throw err;
    }
    const course = courses[0];
    const courseDate = course.date; // La date spécifique du cours

    // 2. Vérifier si des absences existent déjà pour ce cours à sa date spécifique
    const [existing] = await pool.query(
      'SELECT COUNT(*) as count FROM absences WHERE cours_id = ? AND DATE(date) = ?',
      [courseId, courseDate.toISOString().split('T')[0]]
    );
    if (existing[0].count > 0) {
      const err = new Error('La session pour ce cours a déjà été démarrée.');
      err.status = 409; // 409 Conflict
      throw err;
    }

    const filiereId = course.filiere_id;
    const courseName = course.nom;

    // 3. Récupérer tous les étudiants de cette filière
    const [students] = await pool.query(
      'SELECT id, nom, prenom FROM etudiants WHERE filiere_id = ?',
      [filiereId]
    );
    if (students.length === 0) {
      return {
        message: 'Aucun étudiant dans cette filière, aucune absence à créer.',
      };
    }

    // 4. Préparer l'insertion en masse
    const absenceRecords = students.map((student) => [
      student.id,
      student.nom,
      student.prenom,
      courseId,
      courseName,
      courseDate, // Utiliser la date du cours pour l'enregistrement
      AbsenceStatusEnum.ABSENT,
    ]);

    // 5. Insérer tous les étudiants comme 'absent'
    await pool.query(
      'INSERT INTO absences (etudiant_id, nom_etudiant, prenom_etudiant, cours_id, cours_nom, date, statut) VALUES ?',
      [absenceRecords]
    );

    return {
      message: `${students.length} étudiant(s) marqué(s) comme absent(s) par défaut.`,
    };
  },

  // Récupère les cours actifs (aujourd'hui et récemment terminés pour vérification)
  getCoursActifs: async () => {
    const aujourdhui = new Date().toISOString().split('T')[0];
    const [courses] = await pool.query(
      `
      SELECT id, nom, date, heure_debut, heure_fin, filiere_id
      FROM cours 
      WHERE DATE(date) = ?
      ORDER BY heure_debut
    `,
      [aujourdhui]
    );

    return courses;
  },
};

module.exports = CoursService;
