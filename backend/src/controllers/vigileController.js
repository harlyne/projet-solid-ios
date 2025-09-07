const VigileService = require('../services/vigileService');

exports.getAllVigiles = async (req, res) => {
  try {
    const vigiles = await VigileService.getAll();
    res.json(vigiles);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.getVigileById = async (req, res) => {
  try {
    const { id } = req.params;
    const vigile = await VigileService.getById(id);
    if (!vigile) {
      return res.status(404).json({ error: 'Vigile non trouvé' });
    }
    res.json(vigile);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.searchVigiles = async (req, res) => {
  try {
    const vigiles = await VigileService.search(req.query);
    res.json(vigiles);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.createVigile = async (req, res) => {
  try {
    const newVigile = await VigileService.create(req.body);
    res.status(201).json(newVigile);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.updateVigile = async (req, res) => {
  try {
    const { id } = req.params;
    await VigileService.update(id, req.body);
    res.json({ message: 'Vigile modifié' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.deleteVigile = async (req, res) => {
  try {
    const { id } = req.params;
    await VigileService.delete(id);
    res.json({ message: 'Vigile supprimé' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};