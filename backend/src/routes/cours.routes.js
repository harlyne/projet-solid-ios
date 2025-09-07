const express = require('express');
const router = express.Router();
const coursController = require('../controllers/coursController');
const {
  createCoursValidator,
  updateCoursValidator,
} = require('../validators/coursValidator');
const authenticateJWT = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validationMiddleware');

router.get(
  '/',
  authenticateJWT,
  authorizeRoles('admin', 'vigile', 'etudiant'),
  coursController.getAllCours
);
router.get(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin', 'vigile', 'etudiant'),
  coursController.getCoursById
);
router.get(
  '/search',
  authenticateJWT,
  authorizeRoles('admin'),
  coursController.searchCours
);
router.post(
  '/',
  authenticateJWT,
  authorizeRoles('admin'),
  validate(createCoursValidator),
  coursController.createCours
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  validate(updateCoursValidator),
  coursController.updateCours
);
router.post(
  '/:id/start-session',
  authenticateJWT,
  authorizeRoles('admin', 'vigile'),
  coursController.startCourseSession
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  coursController.deleteCours
);

module.exports = router;
