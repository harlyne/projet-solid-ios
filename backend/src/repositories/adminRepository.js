const pool = require('../../config/db');

const AdminRepository = {
  getAll: (callback) => {
    pool.query('SELECT * FROM admins', callback);
  },

  getById: (id, callback) => {
    pool.query('SELECT * FROM admins WHERE id = ?', [id], callback);
  },

  search: (params, callback) => {
    let sql = 'SELECT * FROM admins WHERE 1=1';
    const values = [];
    if (params.nom) { sql += ' AND nom LIKE ?'; values.push(`%${params.nom}%`); }
    if (params.prenom) { sql += ' AND prenom LIKE ?'; values.push(`%${params.prenom}%`); }
    if (params.matricule) { sql += ' AND matricule LIKE ?'; values.push(`%${params.matricule}%`); }
    pool.query(sql, values, callback);
  },

  create: (admin, callback) => {
    const { nom, prenom, email, password, matricule } = admin;
    pool.query(
      'INSERT INTO admins (nom, prenom, email, password, matricule) VALUES (?, ?, ?, ?, ?)',
      [nom, prenom, email, password, matricule],
      callback
    );
  },

  update: (id, admin, callback) => {
    const { nom, prenom, email, password, matricule } = admin;
    pool.query(
      'UPDATE admins SET nom=?, prenom=?, email=?, password=?, matricule=? WHERE id=?',
      [nom, prenom, email, password, matricule, id],
      callback
    );
  },

  delete: (id, callback) => {
    pool.query('DELETE FROM admins WHERE id=?', [id], callback);
  }
};

module.exports = AdminRepository;