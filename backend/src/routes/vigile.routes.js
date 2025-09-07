const express = require('express');
const router = express.Router();
const vigileController = require('../controllers/vigileController');
const {
  createVigileValidator,
  updateVigileValidator,
} = require('../validators/vigileValidator');
const authenticateJWT = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validationMiddleware');

router.get(
  '/',
  authenticateJWT,
  authorizeRoles('admin'),
  vigileController.getAllVigiles
);
router.get(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin', 'vigile'),
  vigileController.getVigileById
);
router.get(
  '/search',
  authenticateJWT,
  authorizeRoles('admin'),
  vigileController.searchVigiles
);
router.post(
  '/',
  authenticateJWT,
  authorizeRoles('admin'),
  validate(createVigileValidator),
  vigileController.createVigile
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  validate(updateVigileValidator),
  vigileController.updateVigile
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  vigileController.deleteVigile
);

module.exports = router;
