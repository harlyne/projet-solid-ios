const pool = require('../../config/db');

const FiliereRepository = {
  getAll: (callback) => {
    pool.query('SELECT * FROM filieres', callback);
  },
  getById: (id, callback) => {
    pool.query('SELECT * FROM filieres WHERE id = ?', [id], callback);
  },
  create: (filiere, callback) => {
    pool.query('INSERT INTO filieres (nom) VALUES (?)', [filiere.nom], callback);
  },
  update: (id, filiere, callback) => {
    pool.query('UPDATE filieres SET nom=? WHERE id=?', [filiere.nom, id], callback);
  },
  delete: (id, callback) => {
    pool.query('DELETE FROM filieres WHERE id=?', [id], callback);
  }
};

module.exports = FiliereRepository;