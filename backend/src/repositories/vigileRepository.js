const pool = require('../../config/db');

const VigileRepository = {
  getAll: (callback) => {
    pool.query('SELECT * FROM vigiles', callback);
  },

  getById: (id, callback) => {
    pool.query('SELECT * FROM vigiles WHERE id = ?', [id], callback);
  },

  search: (params, callback) => {
    let sql = 'SELECT * FROM vigiles WHERE 1=1';
    const values = [];
    if (params.nom) { sql += ' AND nom LIKE ?'; values.push(`%${params.nom}%`); }
    if (params.prenom) { sql += ' AND prenom LIKE ?'; values.push(`%${params.prenom}%`); }
    if (params.matricule) { sql += ' AND matricule LIKE ?'; values.push(`%${params.matricule}%`); }
    pool.query(sql, values, callback);
  },

  create: (vigile, callback) => {
    const { nom, prenom, email, password, matricule } = vigile;
    pool.query(
      'INSERT INTO vigiles (nom, prenom, email, password, matricule) VALUES (?, ?, ?, ?, ?)',
      [nom, prenom, email, password, matricule],
      callback
    );
  },

  update: (id, vigile, callback) => {
    const { nom, prenom, email, password, matricule } = vigile;
    pool.query(
      'UPDATE vigiles SET nom=?, prenom=?, email=?, password=?, matricule=? WHERE id=?',
      [nom, prenom, email, password, matricule, id],
      callback
    );
  },

  delete: (id, callback) => {
    pool.query('DELETE FROM vigiles WHERE id=?', [id], callback);
  }
};

module.exports = VigileRepository;