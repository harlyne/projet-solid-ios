const pool = require('../../config/db');

const EtudiantService = {
  getAll: async () => {
    const [results] = await pool.query(
      `SELECT e.id, e.nom, e.prenom, e.email, e.matricule, e.filiere_id, f.nom AS filiere_nom 
       FROM etudiants e 
       LEFT JOIN filieres f ON e.filiere_id = f.id`
    );
    return results;
  },

  getById: async (id) => {
    const [results] = await pool.query(
      `SELECT e.id, e.nom, e.prenom, e.email, e.matricule, e.filiere_id, f.nom AS filiere_nom 
       FROM etudiants e 
       LEFT JOIN filieres f ON e.filiere_id = f.id 
       WHERE e.id = ?`,
      [id]
    );
    return results[0];
  },

  search: async (params) => {
    const { nom, prenom, matricule, filiere_id } = params;
    let sql = `SELECT e.id, e.nom, e.prenom, e.email, e.matricule, e.filiere_id, f.nom AS filiere_nom 
               FROM etudiants e 
               LEFT JOIN filieres f ON e.filiere_id = f.id 
               WHERE 1=1`;
    const queryParams = [];
    if (nom) {
      sql += ' AND e.nom LIKE ?';
      queryParams.push(`%${nom}%`);
    }
    if (prenom) {
      sql += ' AND e.prenom LIKE ?';
      queryParams.push(`%${prenom}%`);
    }
    if (matricule) {
      sql += ' AND e.matricule LIKE ?';
      queryParams.push(`%${matricule}%`);
    }
    if (filiere_id) {
      sql += ' AND e.filiere_id = ?';
      queryParams.push(filiere_id);
    }

    const [results] = await pool.query(sql, queryParams);
    return results;
  },

  create: async (etudiant) => {
    const { nom, prenom, email, password, matricule, filiere_id } = etudiant;
    // NOTE: En production, il faudra hasher le mot de passe avec bcrypt ici
    const [result] = await pool.query(
      'INSERT INTO etudiants (nom, prenom, email, password, matricule, filiere_id) VALUES (?, ?, ?, ?, ?, ?)',
      [nom, prenom, email, password, matricule, filiere_id]
    );
    return { id: result.insertId, nom, prenom, email, matricule, filiere_id };
  },

  update: async (id, etudiant) => {
    const { nom, prenom, email, password, matricule, filiere_id } = etudiant;
    // NOTE: En production, il faudra hasher le mot de passe ici s'il est modifié
    await pool.query(
      'UPDATE etudiants SET nom=?, prenom=?, email=?, password=?, matricule=?, filiere_id=? WHERE id=?',
      [nom, prenom, email, password, matricule, filiere_id, id]
    );
  },

  delete: async (id) => {
    await pool.query('DELETE FROM etudiants WHERE id=?', [id]);
  },

  // Récupérer les absences/pointages d'un étudiant avec filtres
  getAbsencesByEtudiant: async (filters) => {
    const { etudiantId, statut, coursNom, dateDebut, dateFin } = filters;

    let sql = `
      SELECT 
        a.id,
        a.date,
        a.statut,
        a.created_at,
        p.heure as pointage_heure,
        c.nom as cours_nom,
        c.heure_debut,
        c.heure_fin
      FROM absences a
      LEFT JOIN pointages p ON a.id = p.absence_id
      LEFT JOIN cours c ON a.cours_id = c.id
      WHERE a.etudiant_id = ?
    `;

    const queryParams = [etudiantId];

    if (statut && statut !== 'tous') {
      sql += ' AND a.statut = ?';
      queryParams.push(statut);
    }

    if (coursNom) {
      sql += ' AND c.nom LIKE ?';
      queryParams.push(`%${coursNom}%`);
    }

    if (dateDebut) {
      sql += ' AND a.date >= ?';
      queryParams.push(dateDebut);
    }

    if (dateFin) {
      sql += ' AND a.date <= ?';
      queryParams.push(dateFin);
    }

    sql += ' ORDER BY a.date DESC, c.heure_debut DESC';

    const [results] = await pool.query(sql, queryParams);
    return results;
  },

  // Récupérer les statistiques d'un étudiant
  getStatsByEtudiant: async (etudiantId) => {
    const [results] = await pool.query(
      `SELECT 
        COUNT(*) as total_pointages,
        SUM(CASE WHEN a.statut = 'present' THEN 1 ELSE 0 END) as total_presences,
        SUM(CASE WHEN a.statut = 'retard' THEN 1 ELSE 0 END) as total_retards,
        SUM(CASE WHEN a.statut = 'absent' THEN 1 ELSE 0 END) as total_absences,
        ROUND(
          (SUM(CASE WHEN a.statut IN ('present', 'retard') THEN 1 ELSE 0 END) * 100.0) / COUNT(*),
          2
        ) as taux_presence
      FROM absences a 
      WHERE a.etudiant_id = ?`,
      [etudiantId]
    );

    const stats = results[0] || {
      total_pointages: 0,
      total_presences: 0,
      total_retards: 0,
      total_absences: 0,
      taux_presence: 0,
    };

    return stats;
  },

  // Justifier une absence
  justifierAbsence: async (absenceId, etudiantId, motif) => {
    // Vérifier que l'absence appartient bien à l'étudiant
    const [absences] = await pool.query(
      'SELECT id FROM absences WHERE id = ? AND etudiant_id = ? AND statut = "absent"',
      [absenceId, etudiantId]
    );

    if (absences.length === 0) {
      throw new Error('Absence non trouvée ou déjà justifiée');
    }

    // Créer la justification
    await pool.query(
      'INSERT INTO justifications (absence_id, motif, statut, date_soumission) VALUES (?, ?, "en_attente", NOW())',
      [absenceId, motif]
    );
  },
};

module.exports = EtudiantService;
