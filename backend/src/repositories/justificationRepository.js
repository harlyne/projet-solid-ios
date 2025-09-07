const pool = require('../../config/db');

const JustificationRepository = {
  getAll: (callback) => {
    pool.query('SELECT * FROM justifications', callback);
  },

  getById: (id, callback) => {
    pool.query('SELECT * FROM justifications WHERE id = ?', [id], callback);
  },

  create: (justification, callback) => {
    const {
      absence_id, motif, statut,
      nom_etudiant, prenom_etudiant, filiere_etudiant, cours_etudiant,
      nom_admin, prenom_admin
    } = justification;
    pool.query(
      `INSERT INTO justifications (
        absence_id, motif, statut,
        nom_etudiant, prenom_etudiant, filiere_etudiant, cours_etudiant,
        nom_admin, prenom_admin
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        absence_id, motif, statut || 'en_attente',
        nom_etudiant, prenom_etudiant, filiere_etudiant, cours_etudiant,
        nom_admin, prenom_admin
      ],
      callback
    );
  },

  update: (id, justification, callback) => {
    const {
      absence_id, motif, statut,
      nom_etudiant, prenom_etudiant, filiere_etudiant, cours_etudiant,
      nom_admin, prenom_admin
    } = justification;
    pool.query(
      `UPDATE justifications SET
        absence_id=?, motif=?, statut=?,
        nom_etudiant=?, prenom_etudiant=?, filiere_etudiant=?, cours_etudiant=?,
        nom_admin=?, prenom_admin=?
        WHERE id=?`,
      [
        absence_id, motif, statut,
        nom_etudiant, prenom_etudiant, filiere_etudiant, cours_etudiant,
        nom_admin, prenom_admin, id
      ],
      callback
    );
  },

  delete: (id, callback) => {
    pool.query('DELETE FROM justifications WHERE id=?', [id], callback);
  }
};

module.exports = JustificationRepository;