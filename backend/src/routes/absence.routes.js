const express = require('express');
const router = express.Router();
const absenceController = require('../controllers/absenceController');
const {
  createAbsenceValidator,
  updateAbsenceValidator,
  createPointageValidator,
} = require('../validators/absenceValidator');
const authenticateJWT = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validationMiddleware');

router.get(
  '/search',
  authenticateJWT,
  authorizeRoles('admin', 'vigile', 'etudiant'),
  absenceController.searchAbsences
);
router.get(
  '/',
  authenticateJWT,
  authorizeRoles('admin', 'vigile', 'etudiant'),
  absenceController.getAllAbsences
);
router.get(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin', 'vigile', 'etudiant'),
  absenceController.getAbsenceById
);

// Nouvelle route pour le pointage par le vigile
router.post(
  '/pointage',
  authenticateJWT,
  authorizeRoles('admin', 'vigile'),
  validate(createPointageValidator),
  absenceController.createPointage
);

// Cette route peut être gardée pour une création manuelle par un admin si besoin, sinon elle peut être supprimée.
router.post(
  '/',
  authenticateJWT,
  authorizeRoles('admin'),
  validate(createAbsenceValidator),
  absenceController.createAbsence
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin', 'vigile'),
  validate(updateAbsenceValidator),
  absenceController.updateAbsence
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  absenceController.deleteAbsence
);

module.exports = router;
