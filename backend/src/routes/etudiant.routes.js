const express = require('express');
const router = express.Router();
const etudiantController = require('../controllers/etudiantController');
const {
  createEtudiantValidator,
  updateEtudiantValidator,
} = require('../validators/etudiantValidator');
const authenticateJWT = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validationMiddleware');

router.get(
  '/',
  authenticateJWT,
  authorizeRoles('admin'),
  etudiantController.getAllEtudiants
);
router.get(
  '/search',
  authenticateJWT,
  authorizeRoles('admin', 'vigile'),
  etudiantController.searchEtudiants
);
router.get(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin', 'etudiant'),
  etudiantController.getEtudiantById
);
router.post(
  '/',
  authenticateJWT,
  authorizeRoles('admin'),
  validate(createEtudiantValidator),
  etudiantController.createEtudiant
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  validate(updateEtudiantValidator),
  etudiantController.updateEtudiant
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  etudiantController.deleteEtudiant
);

// Routes spécifiques pour l'interface étudiant
router.get(
  '/profile/me',
  authenticateJWT,
  authorizeRoles('etudiant'),
  etudiantController.getMyProfile
);

router.get(
  '/absences/me',
  authenticateJWT,
  authorizeRoles('etudiant'),
  etudiantController.getMyAbsences
);

router.get(
  '/stats/me',
  authenticateJWT,
  authorizeRoles('etudiant'),
  etudiantController.getMyStats
);

router.post(
  '/justification/:absenceId',
  authenticateJWT,
  authorizeRoles('etudiant'),
  etudiantController.justifierAbsence
);

module.exports = router;
