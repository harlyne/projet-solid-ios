const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const {
  createAdminValidator,
  updateAdminValidator,
} = require('../validators/adminValidator');
const authenticateJWT = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validationMiddleware');

router.get(
  '/',
  authenticateJWT,
  authorizeRoles('admin'),
  adminController.getAllAdmins
);
router.get(
  '/search',
  authenticateJWT,
  authorizeRoles('admin'),
  adminController.searchAdmins
);
router.get(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  adminController.getAdminById
);
router.post(
  '/',
  authenticateJWT,
  authorizeRoles('admin'),
  validate(createAdminValidator),
  adminController.createAdmin
);
router.put(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  validate(updateAdminValidator),
  adminController.updateAdmin
);
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  adminController.deleteAdmin
);

module.exports = router;
