const pool = require('../../config/db');

const AbsenceRepository = {
  getAll: (callback) => {
    pool.query('SELECT * FROM absences', callback);
  },

  getById: (id, callback) => {
    pool.query('SELECT * FROM absences WHERE id = ?', [id], callback);
  },

  create: (absence, callback) => {
    const {
      etudiant_id, cours_id, date, statut,
      nom_etudiant, prenom_etudiant, nom_vigile, prenom_vigile
    } = absence;
    pool.query(
      `INSERT INTO absences (
        etudiant_id, cours_id, date, statut,
        nom_etudiant, prenom_etudiant, nom_vigile, prenom_vigile
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [etudiant_id, cours_id, date, statut, nom_etudiant, prenom_etudiant, nom_vigile, prenom_vigile],
      callback
    );
  },

  update: (id, absence, callback) => {
    const {
      etudiant_id, cours_id, date, statut,
      nom_etudiant, prenom_etudiant, nom_vigile, prenom_vigile
    } = absence;
    pool.query(
      `UPDATE absences SET
        etudiant_id=?, cours_id=?, date=?, statut=?,
        nom_etudiant=?, prenom_etudiant=?, nom_vigile=?, prenom_vigile=?
        WHERE id=?`,
      [etudiant_id, cours_id, date, statut, nom_etudiant, prenom_etudiant, nom_vigile, prenom_vigile, id],
      callback
    );
  },

  delete: (id, callback) => {
    pool.query('DELETE FROM absences WHERE id=?', [id], callback);
  }
};

module.exports = AbsenceRepository;