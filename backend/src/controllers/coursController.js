const CoursService = require('../services/coursService');

// Récupérer tous les cours avec le nom de la filière
exports.getAllCours = async (req, res) => {
  try {
    const cours = await CoursService.getAll();
    res.json(cours);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Récupérer un cours par ID
exports.getCoursById = async (req, res) => {
  try {
    const { id } = req.params;
    const cours = await CoursService.getById(id);
    if (!cours) {
      return res.status(404).json({ error: 'Cours non trouvé' });
    }
    res.json(cours);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Rechercher des cours par nom ou filière
exports.searchCours = async (req, res) => {
  try {
    const cours = await CoursService.search(req.query);
    res.json(cours);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Créer un cours
exports.createCours = async (req, res) => {
  try {
    const newCours = await CoursService.create(req.body);
    res.status(201).json(newCours);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Modifier un cours
exports.updateCours = async (req, res) => {
  try {
    const { id } = req.params;
    await CoursService.update(id, req.body);
    res.json({ message: 'Cours modifié' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Supprimer un cours
exports.deleteCours = async (req, res) => {
  try {
    const { id } = req.params;
    await CoursService.delete(id);
    res.json({ message: 'Cours supprimé' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Démarre une session de cours et crée les absences par défaut
exports.startCourseSession = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await CoursService.startSession(id);
    res.status(201).json(result);
  } catch (err) {
    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Erreur serveur' });
  }
};