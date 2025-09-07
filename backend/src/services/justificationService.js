const pool = require('../../config/db');
const JustificationStatusEnum = require('../utils/justificationStatusEnum');
const AbsenceStatusEnum = require('../utils/absenceStatusEnum');

const JustificationService = {
  getAll: async (params = {}) => {
    const { statut } = params;
    let sql = `SELECT * FROM justifications WHERE 1=1`;
    const queryParams = [];

    if (statut) {
      sql += ' AND statut = ?';
      queryParams.push(statut);
    }

    sql += ' ORDER BY created_at DESC';

    const [results] = await pool.query(sql, queryParams);
    return results;
  },

  getById: async (id) => {
    const [results] = await pool.query(
      `SELECT * FROM justifications WHERE id = ?`,
      [id]
    );
    return results[0];
  },

  create: async (justificationData) => {
    const { absence_id, etudiant_id } = justificationData;

    // 1. Vérifier le statut de l'absence
    const [absenceRows] = await pool.query(
      `SELECT a.statut, a.etudiant_id,
              e.nom as nom_etudiant, e.prenom as prenom_etudiant,
              f.nom as filiere_etudiant, c.nom as cours_etudiant
       FROM absences a
       JOIN etudiants e ON a.etudiant_id = e.id
       JOIN cours c ON a.cours_id = c.id
       JOIN filieres f ON e.filiere_id = f.id
       WHERE a.id = ?`,
      [absence_id]
    );

    if (absenceRows.length === 0) {
      const err = new Error(
        "L'absence que vous essayez de justifier n'existe pas."
      );
      err.status = 404;
      throw err;
    }

    const absence = absenceRows[0];

    // 2. Sécurité : Vérifier que l'absence appartient bien à l'étudiant qui fait la demande
    if (absence.etudiant_id !== etudiant_id) {
      const err = new Error(
        "Vous n'êtes pas autorisé à justifier cette absence."
      );
      err.status = 403; // Forbidden
      throw err;
    }

    // 3. Logique métier : Vérifier que le statut est bien 'absent'
    if (absence.statut !== AbsenceStatusEnum.ABSENT) {
      const err = new Error(
        "Action impossible : vous ne pouvez justifier qu'une absence (statut 'absent')."
      );
      err.status = 409; // Conflict
      throw err;
    }

    // 4. Empêcher les justifications en double
    const [existingJustification] = await pool.query(
      'SELECT id FROM justifications WHERE absence_id = ?',
      [absence_id]
    );

    if (existingJustification.length > 0) {
      const err = new Error(
        'Une justification a déjà été soumise pour cette absence.'
      );
      err.status = 409; // Conflict
      throw err;
    }

    // 5. Préparer toutes les données à insérer
    const fullJustificationData = {
      ...justificationData,
      nom_etudiant: absence.nom_etudiant,
      prenom_etudiant: absence.prenom_etudiant,
      filiere_etudiant: absence.filiere_etudiant,
      cours_etudiant: absence.cours_etudiant,
    };

    // 6. Si tout est bon, créer la justification
    const [result] = await pool.query(
      'INSERT INTO justifications SET ?',
      fullJustificationData
    );
    return { id: result.insertId, ...fullJustificationData };
  },

  update: async (id, statut, admin_id) => {
    // Récupérer le nom de l'admin
    const [adminRows] = await pool.query(
      'SELECT nom, prenom FROM admins WHERE id = ?',
      [admin_id]
    );
    if (adminRows.length === 0) {
      const err = new Error('Administrateur non trouvé.');
      err.status = 404;
      throw err;
    }
    const admin = adminRows[0];

    const [result] = await pool.query(
      'UPDATE justifications SET statut = ?, admin_id = ?, nom_admin = ?, prenom_admin = ? WHERE id = ?',
      [statut, admin_id, admin.nom, admin.prenom, id]
    );
    if (result.affectedRows === 0) {
      const err = new Error('Justification non trouvée.');
      err.status = 404;
      throw err;
    }
    return { message: 'Justification modifiée' };
  },

  delete: async (id) => {
    await pool.query('DELETE FROM justifications WHERE id=?', [id]);
    return { message: 'Justification supprimée' };
  },

  // Recherche avancée avec OR sur plusieurs champs
  search: async (params = {}) => {
    let sql = `SELECT * FROM justifications WHERE 1=1`;
    const queryParams = [];
    const orConditions = [];

    // Recherche textuelle sur plusieurs champs (OR)
    if (params.nom_etudiant) {
      orConditions.push('nom_etudiant LIKE ?');
      queryParams.push(`%${params.nom_etudiant}%`);
    }
    if (params.prenom_etudiant) {
      orConditions.push('prenom_etudiant LIKE ?');
      queryParams.push(`%${params.prenom_etudiant}%`);
    }
    if (params.motif) {
      orConditions.push('motif LIKE ?');
      queryParams.push(`%${params.motif}%`);
    }
    if (params.nom_admin) {
      orConditions.push('nom_admin LIKE ?');
      queryParams.push(`%${params.nom_admin}%`);
    }
    if (params.prenom_admin) {
      orConditions.push('prenom_admin LIKE ?');
      queryParams.push(`%${params.prenom_admin}%`);
    }
    if (orConditions.length > 0) {
      sql += ' AND (' + orConditions.join(' OR ') + ')';
    }
    if (params.statut) {
      sql += ' AND statut = ?';
      queryParams.push(params.statut);
    }
    sql += ' ORDER BY created_at DESC';
    const [results] = await pool.query(sql, queryParams);
    return results;
  },
};

module.exports = JustificationService;
