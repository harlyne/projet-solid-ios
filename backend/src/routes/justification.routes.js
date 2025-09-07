const express = require('express');
const router = express.Router();
const justificationController = require('../controllers/justificationController');
const {
  createJustificationValidator,
  updateJustificationValidator,
} = require('../validators/justificationValidator');
const authenticateJWT = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validationMiddleware');

// Route de recherche avancée
router.get(
  '/search',
  authenticateJWT,
  authorizeRoles('admin', 'etudiant', 'vigile'),
  justificationController.searchJustifications
);

router.get(
  '/',
  authenticateJWT,
  authorizeRoles('admin', 'etudiant', 'vigile'),
  justificationController.getAllJustifications
);
router.get(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin', 'etudiant', 'vigile'),
  justificationController.getJustificationById
);
router.post(
  '/',
  authenticateJWT,
  authorizeRoles('admin', 'etudiant'),
  validate(createJustificationValidator),
  justificationController.createJustification
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  validate(updateJustificationValidator),
  justificationController.updateJustification
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  justificationController.deleteJustification
);

module.exports = router;
