const pool = require('../../config/db');

const CoursRepository = {
  getAll: (callback) => {
    pool.query('SELECT * FROM cours', callback);
  },

  getById: (id, callback) => {
    pool.query('SELECT * FROM cours WHERE id = ?', [id], callback);
  },

  search: (params, callback) => {
    let sql = 'SELECT * FROM cours WHERE 1=1';
    const values = [];
    if (params.nom) { sql += ' AND nom LIKE ?'; values.push(`%${params.nom}%`); }
    if (params.filiere) { sql += ' AND filiere LIKE ?'; values.push(`%${params.filiere}%`); }
    if (params.date) { sql += ' AND date = ?'; values.push(params.date); }
    pool.query(sql, values, callback);
  },

  create: (cours, callback) => {
    const { nom, date, heure_debut, heure_fin, filiere } = cours;
    pool.query(
      'INSERT INTO cours (nom, date, heure_debut, heure_fin, filiere) VALUES (?, ?, ?, ?, ?)',
      [nom, date, heure_debut, heure_fin, filiere],
      callback
    );
  },

  update: (id, cours, callback) => {
    const { nom, date, heure_debut, heure_fin, filiere } = cours;
    pool.query(
      'UPDATE cours SET nom=?, date=?, heure_debut=?, heure_fin=?, filiere=? WHERE id=?',
      [nom, date, heure_debut, heure_fin, filiere, id],
      callback
    );
  },

  delete: (id, callback) => {
    pool.query('DELETE FROM cours WHERE id=?', [id], callback);
  }
};

module.exports = CoursRepository;