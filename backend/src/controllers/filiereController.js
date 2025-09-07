// Recherche de filières par nom
exports.searchFilieres = async (req, res) => {
  try {
    const { nom } = req.query;
    const filieres = await FiliereService.search(nom);
    res.json(filieres);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
const FiliereService = require('../services/filiereService');

// Récupérer toutes les filières
exports.getAllFilieres = async (req, res) => {
  try {
    const filieres = await FiliereService.getAll();
    res.json(filieres);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Récupérer une filière par ID
exports.getFiliereById = async (req, res) => {
  try {
    const { id } = req.params;
    const filiere = await FiliereService.getById(id);
    if (!filiere) {
      return res.status(404).json({ error: 'Filière non trouvée' });
    }
    res.json(filiere);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Créer une filière
exports.createFiliere = async (req, res) => {
  try {
    const newFiliere = await FiliereService.create(req.body);
    res.status(201).json(newFiliere);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Modifier une filière
exports.updateFiliere = async (req, res) => {
  try {
    const { id } = req.params;
    await FiliereService.update(id, req.body);
    res.json({ message: 'Filière modifiée' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Supprimer une filière
exports.deleteFiliere = async (req, res) => {
  try {
    const { id } = req.params;
    await FiliereService.delete(id);
    res.json({ message: 'Filière supprimée' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
