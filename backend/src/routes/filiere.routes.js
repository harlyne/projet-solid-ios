const express = require('express');
const router = express.Router();
const filiereController = require('../controllers/filiereController');
const authenticateJWT = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const {
  createFiliereValidator,
  updateFiliereValidator,
} = require('../validators/filiereValidator');
const validate = require('../middlewares/validationMiddleware');

// Recherche de filières par nom (accessible admin et vigile)
router.get(
  '/search',
  authenticateJWT,
  authorizeRoles('admin', 'vigile'),
  filiereController.searchFilieres
);

router.get(
  '/',
  authenticateJWT,
  authorizeRoles('admin', 'vigile'),
  filiereController.getAllFilieres
);
router.get(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  filiereController.getFiliereById
);
router.post(
  '/',
  authenticateJWT,
  authorizeRoles('admin'),
  validate(createFiliereValidator),
  filiereController.createFiliere
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  validate(updateFiliereValidator),
  filiereController.updateFiliere
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  filiereController.deleteFiliere
);

module.exports = router;
