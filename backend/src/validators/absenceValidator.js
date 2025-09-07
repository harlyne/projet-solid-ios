const { body } = require('express-validator');
const AbsenceStatusEnum = require('../utils/absenceStatusEnum');

exports.createAbsenceValidator = [
  body('etudiant_id').isInt().withMessage('ID étudiant invalide'),
  body('cours_id').isInt().withMessage('ID cours invalide'),
  body('vigile_id').isInt().withMessage('ID vigile invalide'),
  body('date').notEmpty().isISO8601().withMessage('Date invalide'),
  body('statut')
    .notEmpty().isIn(Object.values(AbsenceStatusEnum))
    .withMessage(`Statut doit être ${Object.values(AbsenceStatusEnum).join(', ')}`)
];

exports.updateAbsenceValidator = [
  body('etudiant_id').optional().isInt(),
  body('cours_id').optional().isInt(),
  body('vigile_id').optional().isInt(),
  body('date').optional().isISO8601(),
  body('statut')
    .optional()
    .isIn(Object.values(AbsenceStatusEnum)).withMessage(`Statut doit être ${Object.values(AbsenceStatusEnum).join(', ')}`)
];

exports.createPointageValidator = [
  body('etudiant_id').isInt().withMessage('ID étudiant invalide'),
  body('cours_id').isInt().withMessage('ID cours invalide'),
  body('vigile_id').isInt().withMessage('ID vigile invalide')
];