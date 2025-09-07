const express = require('express');
const router = express.Router();
const statistiqueController = require('../controllers/statistiqueController');
const authenticateJWT = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');

// Statistiques globales (admin)
router.get(
  '/global',
  authenticateJWT,
  authorizeRoles('admin'),
  statistiqueController.getGlobalStats
);

// Statistiques pour un étudiant (par id)
router.get(
  '/etudiant/:id',
  authenticateJWT,
  authorizeRoles('admin', 'etudiant'),
  statistiqueController.getEtudiantStats
);

// Statistiques pour un vigile (par id)
router.get(
  '/vigile/:id',
  authenticateJWT,
  authorizeRoles('admin', 'vigile'),
  statistiqueController.getVigileStats
);

// Statistiques hebdomadaires (admin)
router.get(
  '/weekly',
  authenticateJWT,
  authorizeRoles('admin'),
  statistiqueController.getWeeklyStats
);

module.exports = router;
