const JustificationService = require('../services/justificationService');

exports.getAllJustifications = async (req, res) => {
  try {
    const justifications = await JustificationService.getAll(req.query);
    res.json(justifications);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.getJustificationById = async (req, res) => {
  try {
    const { id } = req.params;
    const justification = await JustificationService.getById(id);
    if (!justification) {
      return res.status(404).json({ error: 'Justification non trouvée' });
    }
    res.json(justification);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.createJustification = async (req, res) => {
  try {
    const { absence_id, motif } = req.body;
    const newJustification = {
      absence_id,
      motif,
      etudiant_id: req.user.id, // On récupère l'ID de l'étudiant depuis le token JWT
      statut: 'en_attente', // Le statut est toujours 'en_attente' à la création
    };
    const createdJustification = await JustificationService.create(
      newJustification
    );
    res.status(201).json(createdJustification);
  } catch (err) {
    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Erreur serveur' });
  }
};

exports.updateJustification = async (req, res) => {
  try {
    const { id } = req.params;
    const { statut } = req.body; // L'admin ne met à jour que le statut
    const admin_id = req.user.id;
    const result = await JustificationService.update(id, statut, admin_id);
    res.json(result);
  } catch (err) {
    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Erreur serveur' });
  }
};

exports.deleteJustification = async (req, res) => {
  try {
    const { id } = req.params;
    await JustificationService.delete(id);
    res.json({ message: 'Justification supprimée' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Recherche avancée des justifications
exports.searchJustifications = async (req, res) => {
  try {
    const justifications = await JustificationService.search(req.query);
    res.json(justifications);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
