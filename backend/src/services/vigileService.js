const pool = require('../../config/db');

const VigileService = {
  getAll: async () => {
    const [results] = await pool.query(
      'SELECT id, nom, prenom, email, matricule FROM vigiles'
    );
    return results;
  },

  getById: async (id) => {
    const [results] = await pool.query(
      'SELECT id, nom, prenom, email, matricule FROM vigiles WHERE id = ?',
      [id]
    );
    return results[0];
  },

  search: async (params) => {
    const { nom, prenom, matricule } = params;
    let sql = 'SELECT id, nom, prenom, email, matricule FROM vigiles WHERE 1=1';
    const queryParams = [];
    if (nom) {
      sql += ' AND nom LIKE ?';
      queryParams.push(`%${nom}%`);
    }
    if (prenom) {
      sql += ' AND prenom LIKE ?';
      queryParams.push(`%${prenom}%`);
    }
    if (matricule) {
      sql += ' AND matricule LIKE ?';
      queryParams.push(`%${matricule}%`);
    }
    const [results] = await pool.query(sql, queryParams);
    return results;
  },

  create: async (vigile) => {
    const { nom, prenom, email, password, matricule } = vigile;
    const [result] = await pool.query(
      'INSERT INTO vigiles (nom, prenom, email, password, matricule) VALUES (?, ?, ?, ?, ?)',
      [nom, prenom, email, password, matricule]
    );
    return { id: result.insertId, nom, prenom, email, matricule };
  },

  update: async (id, vigile) => {
    const { nom, prenom, email, password, matricule } = vigile;
    await pool.query(
      'UPDATE vigiles SET nom=?, prenom=?, email=?, password=?, matricule=? WHERE id=?',
      [nom, prenom, email, password, matricule, id]
    );
  },

  delete: async (id) => {
    await pool.query('DELETE FROM vigiles WHERE id=?', [id]);
  },
};

module.exports = VigileService;
