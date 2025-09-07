const EtudiantService = require('../services/etudiantService');

// Récupérer tous les étudiants avec le nom de la filière
exports.getAllEtudiants = async (req, res) => {
  try {
    const etudiants = await EtudiantService.getAll();
    res.json(etudiants);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Récupérer un étudiant par ID
exports.getEtudiantById = async (req, res) => {
  try {
    const { id } = req.params;
    const etudiant = await EtudiantService.getById(id);
    if (!etudiant) {
      return res.status(404).json({ error: 'Etudiant non trouvé' });
    }
    res.json(etudiant);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Recherche d'étudiants
exports.searchEtudiants = async (req, res) => {
  try {
    const etudiants = await EtudiantService.search(req.query);
    res.json(etudiants);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Créer un étudiant
exports.createEtudiant = async (req, res) => {
  try {
    const newEtudiant = await EtudiantService.create(req.body);
    res.status(201).json(newEtudiant);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Modifier un étudiant
exports.updateEtudiant = async (req, res) => {
  try {
    const { id } = req.params;
    await EtudiantService.update(id, req.body);
    res.json({ message: 'Etudiant modifié' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Supprimer un étudiant
exports.deleteEtudiant = async (req, res) => {
  try {
    const { id } = req.params;
    await EtudiantService.delete(id);
    res.json({ message: 'Etudiant supprimé' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Récupérer le profil de l'étudiant connecté
exports.getMyProfile = async (req, res) => {
  try {
    const etudiantId = req.user.id; // ID de l'étudiant connecté depuis le JWT
    const etudiant = await EtudiantService.getById(etudiantId);
    if (!etudiant) {
      return res.status(404).json({ error: 'Profil non trouvé' });
    }
    res.json(etudiant);
  } catch (err) {
    console.error('Erreur getMyProfile:', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Récupérer les absences/pointages de l'étudiant connecté
exports.getMyAbsences = async (req, res) => {
  try {
    const etudiantId = req.user.id;
    const { statut, coursNom, dateDebut, dateFin } = req.query;

    const filters = {
      etudiantId,
      statut,
      coursNom,
      dateDebut,
      dateFin,
    };

    const absences = await EtudiantService.getAbsencesByEtudiant(filters);
    res.json(absences);
  } catch (err) {
    console.error('Erreur getMyAbsences:', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Récupérer les statistiques de l'étudiant connecté
exports.getMyStats = async (req, res) => {
  try {
    const etudiantId = req.user.id;
    const stats = await EtudiantService.getStatsByEtudiant(etudiantId);
    res.json(stats);
  } catch (err) {
    console.error('Erreur getMyStats:', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Justifier une absence
exports.justifierAbsence = async (req, res) => {
  try {
    const etudiantId = req.user.id;
    const { absenceId } = req.params;
    const { motif } = req.body;

    if (!motif || motif.trim() === '') {
      return res.status(400).json({ error: 'Le motif est requis' });
    }

    await EtudiantService.justifierAbsence(absenceId, etudiantId, motif);
    res.json({ message: 'Absence justifiée avec succès' });
  } catch (err) {
    console.error('Erreur justifierAbsence:', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
