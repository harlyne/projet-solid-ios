const AbsenceService = require('../services/absenceService');

exports.searchAbsences = async (req, res) => {
  try {
    const absences = await AbsenceService.search(req.query);
    res.json(absences);
  } catch (err) {
    console.error('Erreur search absences:', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.getAllAbsences = async (req, res) => {
  try {
    const absences = await AbsenceService.getAll();
    res.json(absences);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.getAbsenceById = async (req, res) => {
  try {
    const { id } = req.params;
    const absence = await AbsenceService.getById(id);
    if (!absence) {
      return res.status(404).json({ error: 'Absence non trouvée' });
    }
    res.json(absence);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.createAbsence = async (req, res) => {
  try {
    const newAbsence = await AbsenceService.create(req.body);
    res.status(201).json(newAbsence);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.createPointage = async (req, res) => {
  try {
    const pointage = await AbsenceService.createPointage(req.body);
    res.status(201).json(pointage);
  } catch (err) {
    console.error(err);

    const status = err.status || 500;
    const message = err.status
      ? err.message
      : 'Erreur serveur lors de la création du pointage.';
    res.status(status).json({ error: message });
  }
};

exports.updateAbsence = async (req, res) => {
  try {
    const { id } = req.params;
    await AbsenceService.update(id, req.body);
    res.json({ message: 'Absence modifiée' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.deleteAbsence = async (req, res) => {
  try {
    const { id } = req.params;
    await AbsenceService.delete(id);
    res.json({ message: 'Absence supprimée' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
