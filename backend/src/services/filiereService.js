const pool = require('../../config/db');

const FiliereService = {
  getAll: async () => {
    const [results] = await pool.query('SELECT * FROM filieres');
    return results;
  },

  getById: async (id) => {
    const [results] = await pool.query('SELECT * FROM filieres WHERE id = ?', [
      id,
    ]);
    return results[0];
  },

  create: async (filiere) => {
    const { nom } = filiere;
    const [result] = await pool.query('INSERT INTO filieres (nom) VALUES (?)', [
      nom,
    ]);
    return { id: result.insertId, nom };
  },

  update: async (id, filiere) => {
    const { nom } = filiere;
    await pool.query('UPDATE filieres SET nom=? WHERE id=?', [nom, id]);
  },

  delete: async (id) => {
    await pool.query('DELETE FROM filieres WHERE id=?', [id]);
  },

  search: async (nom) => {
    if (!nom) return [];
    const [results] = await pool.query(
      'SELECT * FROM filieres WHERE nom LIKE ?',
      [`%${nom}%`]
    );
    return results;
  },
};

module.exports = FiliereService;
