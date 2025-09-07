const pool = require('../../config/db');

const EtudiantRepository = {
  getAll: (callback) => {
    pool.query('SELECT * FROM etudiants', callback);
  },

  getById: (id, callback) => {
    pool.query('SELECT * FROM etudiants WHERE id = ?', [id], callback);
  },

  search: (params, callback) => {
    let sql = 'SELECT * FROM etudiants WHERE 1=1';
    const values = [];
    if (params.nom) { sql += ' AND nom LIKE ?'; values.push(`%${params.nom}%`); }
    if (params.prenom) { sql += ' AND prenom LIKE ?'; values.push(`%${params.prenom}%`); }
    if (params.matricule) { sql += ' AND matricule LIKE ?'; values.push(`%${params.matricule}%`); }
    if (params.filiere) { sql += ' AND filiere LIKE ?'; values.push(`%${params.filiere}%`); }
    pool.query(sql, values, callback);
  },

  create: (etudiant, callback) => {
    const { nom, prenom, email, password, matricule, filiere } = etudiant;
    pool.query(
      'INSERT INTO etudiants (nom, prenom, email, password, matricule, filiere) VALUES (?, ?, ?, ?, ?, ?)',
      [nom, prenom, email, password, matricule, filiere],
      callback
    );
  },

  update: (id, etudiant, callback) => {
    const { nom, prenom, email, password, matricule, filiere } = etudiant;
    pool.query(
      'UPDATE etudiants SET nom=?, prenom=?, email=?, password=?, matricule=?, filiere=? WHERE id=?',
      [nom, prenom, email, password, matricule, filiere, id],
      callback
    );
  },

  delete: (id, callback) => {
    pool.query('DELETE FROM etudiants WHERE id=?', [id], callback);
  }
};

module.exports = EtudiantRepository;