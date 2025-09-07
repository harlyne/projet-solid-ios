const pool = require('../../config/db');

const AdminService = {
  getAll: async () => {
    const [results] = await pool.query(
      'SELECT id, nom, prenom, email, matricule FROM admins'
    );
    return results;
  },

  getById: async (id) => {
    const [results] = await pool.query(
      'SELECT id, nom, prenom, email, matricule FROM admins WHERE id = ?',
      [id]
    );
    return results[0];
  },

  search: async (params) => {
    const { nom, prenom, matricule } = params;
    let sql = 'SELECT id, nom, prenom, email, matricule FROM admins WHERE 1=0';
    const queryParams = [];
    if (nom) {
      sql += ' OR nom LIKE ?';
      queryParams.push(`%${nom}%`);
    }
    if (prenom) {
      sql += ' OR prenom LIKE ?';
      queryParams.push(`%${prenom}%`);
    }
    if (matricule) {
      sql += ' OR matricule LIKE ?';
      queryParams.push(`%${matricule}%`);
    }
    const [results] = await pool.query(sql, queryParams);
    return results;
  },

  create: async (admin) => {
    const { nom, prenom, email, password, matricule } = admin;
    const [result] = await pool.query(
      'INSERT INTO admins (nom, prenom, email, password, matricule) VALUES (?, ?, ?, ?, ?)',
      [nom, prenom, email, password, matricule]
    );
    return { id: result.insertId, nom, prenom, email, matricule };
  },

  update: async (id, admin) => {
    const { nom, prenom, email, password, matricule } = admin;
    await pool.query(
      'UPDATE admins SET nom=?, prenom=?, email=?, password=?, matricule=? WHERE id=?',
      [nom, prenom, email, password, matricule, id]
    );
  },

  delete: async (id) => {
    await pool.query('DELETE FROM admins WHERE id=?', [id]);
  },
};

module.exports = AdminService;
