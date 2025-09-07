const pool = require('../../config/db');
const AbsenceStatusEnum = require('../utils/absenceStatusEnum');

const AbsenceService = {
  getAll: async () => {
    const [results] = await pool.query(
      `SELECT a.*, e.nom AS etudiant_nom, e.prenom AS etudiant_prenom, 
                c.nom AS cours_nom, v.nom AS vigile_nom, v.prenom AS vigile_prenom
         FROM absences a
         LEFT JOIN etudiants e ON a.etudiant_id = e.id
         LEFT JOIN cours c ON a.cours_id = c.id
         LEFT JOIN vigiles v ON a.vigile_id = v.id`
    );
    return results;
  },

  getById: async (id) => {
    const [results] = await pool.query(
      `SELECT a.*, e.nom AS etudiant_nom, e.prenom AS etudiant_prenom, e.matricule,
                c.nom AS cours_nom, v.nom AS vigile_nom, v.prenom AS vigile_prenom
         FROM absences a
         LEFT JOIN etudiants e ON a.etudiant_id = e.id
         LEFT JOIN cours c ON a.cours_id = c.id
         LEFT JOIN vigiles v ON a.vigile_id = v.id
         WHERE a.id = ?`,
      [id]
    );
    return results[0];
  },

  create: async (absence) => {
    const { etudiant_id, cours_id, date, statut, vigile_id } = absence;
    const [result] = await pool.query(
      'INSERT INTO absences (etudiant_id, cours_id, date, statut, vigile_id) VALUES (?, ?, ?, ?, ?)',
      [etudiant_id, cours_id, date, statut, vigile_id]
    );
    return { id: result.insertId, ...absence };
  },

  createPointage: async (pointageData) => {
    const { etudiant_id, cours_id, vigile_id } = pointageData;
    const pointageTime = new Date();

    // 1. Récupérer la date et l'heure de début et fin du cours
    const [coursResults] = await pool.query(
      'SELECT nom, date, heure_debut, heure_fin FROM cours WHERE id = ?',
      [cours_id]
    );
    if (coursResults.length === 0) {
      const err = new Error('Cours non trouvé.');
      err.status = 404;
      throw err;
    }
    const cours = coursResults[0];

    // 2. Vérifier que le pointage se fait pendant le créneau autorisé
    // Construire la date/heure de début et fin du cours
    let coursDateStr;
    if (typeof cours.date === 'string') {
      coursDateStr = cours.date.split('T')[0];
    } else if (cours.date instanceof Date) {
      coursDateStr =
        cours.date.getFullYear() +
        '-' +
        String(cours.date.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(cours.date.getDate()).padStart(2, '0');
    } else {
      throw new Error('Format de date de cours inconnu');
    }

    const coursDebutTime = new Date(`${coursDateStr}T${cours.heure_debut}`);
    const finCoursTime = new Date(`${coursDateStr}T${cours.heure_fin}`);

    // Autoriser le pointage depuis le début de la journée jusqu'à la fin du cours
    const debutPointageAutorise = new Date(`${coursDateStr}T00:00:00`); // Depuis minuit
    const finPointageAutorise = finCoursTime; // Jusqu'à la fin du cours EXACTEMENT

    if (
      pointageTime < debutPointageAutorise ||
      pointageTime > finPointageAutorise
    ) {
      const err = new Error(
        `Le pointage n'est autorisé que le jour du cours jusqu'à ${finPointageAutorise.toLocaleTimeString()}. Après cette heure, l'étudiant est considéré comme absent.`
      );
      err.status = 400;
      throw err;
    }

    // 3. Trouver l'absence par défaut pour cet étudiant, pour ce cours, à la date du cours
    let courseDateForQuery;
    if (typeof cours.date === 'string') {
      courseDateForQuery = cours.date.split('T')[0];
    } else if (cours.date instanceof Date) {
      courseDateForQuery =
        cours.date.getFullYear() +
        '-' +
        String(cours.date.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(cours.date.getDate()).padStart(2, '0');
    } else {
      throw new Error('Format de date de cours inconnu');
    }

    let [absenceRows] = await pool.query(
      'SELECT id, statut FROM absences WHERE etudiant_id = ? AND cours_id = ? AND DATE(date) = ?',
      [etudiant_id, cours_id, courseDateForQuery]
    );

    // Si aucun enregistrement d'absence n'existe, on le crée automatiquement
    if (absenceRows.length === 0) {
      console.log(
        "Aucun enregistrement d'absence trouvé, création automatique..."
      );

      // Récupérer les informations complètes de l'étudiant
      const [etudiantRows] = await pool.query(
        'SELECT id, nom, prenom FROM etudiants WHERE id = ?',
        [etudiant_id]
      );

      if (etudiantRows.length === 0) {
        const err = new Error('Étudiant non trouvé.');
        err.status = 404;
        throw err;
      }

      const etudiant = etudiantRows[0];

      // Créer l'enregistrement d'absence par défaut avec toutes les informations
      const [insertResult] = await pool.query(
        'INSERT INTO absences (etudiant_id, nom_etudiant, prenom_etudiant, cours_id, cours_nom, date, statut) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [
          etudiant_id,
          etudiant.nom,
          etudiant.prenom,
          cours_id,
          cours.nom,
          courseDateForQuery,
          AbsenceStatusEnum.ABSENT,
        ]
      );

      console.log('Enregistrement créé avec ID:', insertResult.insertId);

      // Récupérer l'enregistrement créé
      [absenceRows] = await pool.query(
        'SELECT id, statut FROM absences WHERE id = ?',
        [insertResult.insertId]
      );
    }

    const absence = absenceRows[0];
    if (absence.statut !== AbsenceStatusEnum.ABSENT) {
      const err = new Error('Cet étudiant a déjà été pointé.');
      err.status = 409; // Conflict
      throw err;
    }

    // 3. Construction correcte de la date/heure de début du cours en LOCAL
    let dateStr;
    if (typeof cours.date === 'string') {
      dateStr = cours.date.split('T')[0];
    } else if (cours.date instanceof Date) {
      dateStr =
        cours.date.getFullYear() +
        '-' +
        String(cours.date.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(cours.date.getDate()).padStart(2, '0');
    } else {
      throw new Error('Format de date de cours inconnu');
    }
    const debutCoursTime = new Date(`${dateStr}T${cours.heure_debut}`);

    // 4. Calcul de la différence en minutes (toujours en local)
    const minutesDeDifference =
      (pointageTime.getTime() - coursDebutTime.getTime()) / (1000 * 60);

    // 5. Statut : présent si arrive avant ou dans les 30 min après le début, retard après 30 min
    let newStatut;
    if (minutesDeDifference <= 30) {
      // Étudiant arrive avant le début du cours ou dans les 30 minutes suivantes → PRÉSENT
      newStatut = AbsenceStatusEnum.PRESENT;
    } else {
      // Étudiant arrive plus de 30 minutes après le début du cours → RETARD
      newStatut = AbsenceStatusEnum.RETARD;
    }

    // 6. Récupérer les informations du vigile pour les enregistrer
    const [vigileResults] = await pool.query(
      'SELECT nom, prenom FROM vigiles WHERE id = ?',
      [vigile_id]
    );
    if (vigileResults.length === 0) {
      const err = new Error('Vigile non trouvé.');
      err.status = 404;
      throw err;
    }
    const vigile = vigileResults[0];

    // 7. Mettre à jour l'enregistrement d'absence existant avec toutes les informations
    const updateResult = await pool.query(
      'UPDATE absences SET statut = ?, vigile_id = ?, nom_vigile = ?, prenom_vigile = ?, pointage_heure = ? WHERE id = ?',
      [
        newStatut,
        vigile_id,
        vigile.nom,
        vigile.prenom,
        pointageTime.toTimeString().split(' ')[0],
        absence.id,
      ]
    );

    console.log('Update result:', updateResult[0]);

    // 8. Renvoyer l'enregistrement mis à jour
    const finalRecord = await AbsenceService.getById(absence.id);
    console.log('Enregistrement final retourné:', finalRecord);
    return finalRecord;
  },

  update: async (id, absence) => {
    const { etudiant_id, cours_id, date, statut, vigile_id } = absence;
    await pool.query(
      'UPDATE absences SET etudiant_id=?, cours_id=?, date=?, statut=?, vigile_id=? WHERE id=?',
      [etudiant_id, cours_id, date, statut, vigile_id, id]
    );
  },

  delete: async (id) => {
    await pool.query('DELETE FROM absences WHERE id=?', [id]);
  },

  search: async (params) => {
    let sql = `SELECT a.*, 
                e.nom AS etudiant_nom, e.prenom AS etudiant_prenom, e.matricule,
                c.nom AS cours_nom, c.heure_debut, c.heure_fin, c.date as date_cours,
                v.nom AS vigile_nom, v.prenom AS vigile_prenom,
                f.nom AS filiere_nom
      FROM absences a
      LEFT JOIN etudiants e ON a.etudiant_id = e.id
      LEFT JOIN cours c ON a.cours_id = c.id
      LEFT JOIN vigiles v ON a.vigile_id = v.id
      LEFT JOIN filieres f ON e.filiere_id = f.id
      WHERE 1=1`;
    const queryParams = [];

    // Filtre par vigile_id (obligatoire pour le vigile connecté)
    if (params.vigile_id) {
      sql += ' AND a.vigile_id = ?';
      queryParams.push(params.vigile_id);
    }

    // Construire les conditions de recherche avec OR
    const searchConditions = [];

    if (params.nom_etudiant) {
      searchConditions.push(
        '(e.nom LIKE ? OR e.prenom LIKE ? OR a.nom_etudiant LIKE ?)'
      );
      queryParams.push(
        `%${params.nom_etudiant}%`,
        `%${params.nom_etudiant}%`,
        `%${params.nom_etudiant}%`
      );
    }
    if (params.prenom_etudiant) {
      searchConditions.push('(e.prenom LIKE ? OR a.prenom_etudiant LIKE ?)');
      queryParams.push(
        `%${params.prenom_etudiant}%`,
        `%${params.prenom_etudiant}%`
      );
    }
    if (params.cours_nom) {
      searchConditions.push('c.nom LIKE ?');
      queryParams.push(`%${params.cours_nom}%`);
    }
    if (params.vigile_nom) {
      searchConditions.push('(v.nom LIKE ? OR a.nom_vigile LIKE ?)');
      queryParams.push(`%${params.vigile_nom}%`, `%${params.vigile_nom}%`);
    }
    if (params.vigile_prenom) {
      searchConditions.push('(v.prenom LIKE ? OR a.prenom_vigile LIKE ?)');
      queryParams.push(
        `%${params.vigile_prenom}%`,
        `%${params.vigile_prenom}%`
      );
    }

    // Ajouter les conditions de recherche avec OR
    if (searchConditions.length > 0) {
      sql += ' AND (' + searchConditions.join(' OR ') + ')';
    }

    // Ajouter les filtres spécifiques avec AND
    if (params.statut) {
      sql += ' AND a.statut = ?';
      queryParams.push(params.statut);
    }
    if (params.date) {
      sql += ' AND DATE(a.date) = ?';
      queryParams.push(params.date);
    }

    const [results] = await pool.query(sql, queryParams);
    return results;
  },

  // Marque automatiquement les étudiants absents après la fin d'un cours
  marquerAbsentsAutomatiquement: async (coursId) => {
    try {
      // 1. Récupérer les informations du cours
      const [coursResults] = await pool.query(
        'SELECT filiere_id, nom, date FROM cours WHERE id = ?',
        [coursId]
      );

      if (coursResults.length === 0) {
        console.log(`Cours ${coursId} non trouvé`);
        return;
      }

      const cours = coursResults[0];
      const coursDateStr = cours.date.toISOString().split('T')[0];

      // 2. Récupérer tous les étudiants de la filière qui ne sont pas encore pointés
      const [etudiantsAbsents] = await pool.query(
        `
        SELECT e.id, e.nom, e.prenom 
        FROM etudiants e 
        WHERE e.filiere_id = ? 
        AND e.id NOT IN (
          SELECT DISTINCT etudiant_id 
          FROM absences 
          WHERE cours_id = ? AND DATE(date) = ?
        )
      `,
        [cours.filiere_id, coursId, coursDateStr]
      );

      // 3. Créer les enregistrements d'absence pour chaque étudiant non pointé
      if (etudiantsAbsents.length > 0) {
        const absenceRecords = etudiantsAbsents.map((etudiant) => [
          etudiant.id,
          etudiant.nom,
          etudiant.prenom,
          coursId,
          cours.nom,
          coursDateStr,
          AbsenceStatusEnum.ABSENT,
        ]);

        await pool.query(
          'INSERT INTO absences (etudiant_id, nom_etudiant, prenom_etudiant, cours_id, cours_nom, date, statut) VALUES ?',
          [absenceRecords]
        );

        console.log(
          `${etudiantsAbsents.length} étudiants marqués automatiquement comme absents pour le cours ${cours.nom}`
        );
      } else {
        console.log(
          `Aucun étudiant absent automatiquement pour le cours ${cours.nom}`
        );
      }
    } catch (error) {
      console.error('Erreur lors du marquage automatique des absents:', error);
    }
  },

  // Marque automatiquement les retards pendant un cours
  marquerRetardsAutomatiquement: async (coursId, heureRetardLimit) => {
    try {
      const coursDateStr = new Date().toISOString().split('T')[0];

      // Mettre à jour les pointages effectués après la limite de retard
      const [updateResult] = await pool.query(
        `
        UPDATE absences 
        SET statut = ? 
        WHERE cours_id = ? 
        AND DATE(date) = ? 
        AND statut = ? 
        AND pointage_heure > ?
      `,
        [
          AbsenceStatusEnum.RETARD,
          coursId,
          coursDateStr,
          AbsenceStatusEnum.PRESENT,
          heureRetardLimit.toTimeString().split(' ')[0],
        ]
      );

      if (updateResult.affectedRows > 0) {
        console.log(
          `${updateResult.affectedRows} étudiants marqués en retard pour le cours ${coursId}`
        );
      }
    } catch (error) {
      console.error('Erreur lors du marquage automatique des retards:', error);
    }
  },
};

module.exports = AbsenceService;
