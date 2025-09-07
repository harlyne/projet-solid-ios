// Statistiques hebdomadaires (présences, absences, retards par jour)
exports.getWeeklyStats = async (req, res) => {
  try {
    const stats = await StatistiqueService.getWeeklyStats();
    res.json(stats);
  } catch (err) {
    res
      .status(500)
      .json({ error: 'Erreur lors du calcul des statistiques hebdomadaires' });
  }
};
const StatistiqueService = require('../services/statistiqueService');

exports.getGlobalStats = async (req, res) => {
  try {
    const stats = await StatistiqueService.getGlobalStats();
    res.json(stats);
  } catch (err) {
    res
      .status(500)
      .json({ error: 'Erreur lors du calcul des statistiques globales' });
  }
};

exports.getEtudiantStats = async (req, res) => {
  try {
    const { id } = req.params;
    const stats = await StatistiqueService.getEtudiantStats(id);
    res.json(stats);
  } catch (err) {
    res
      .status(500)
      .json({ error: 'Erreur lors du calcul des statistiques étudiant' });
  }
};

exports.getVigileStats = async (req, res) => {
  try {
    const { id } = req.params;
    const stats = await StatistiqueService.getVigileStats(id);
    res.json(stats);
  } catch (err) {
    res
      .status(500)
      .json({ error: 'Erreur lors du calcul des statistiques vigile' });
  }
};
