const { body } = require('express-validator');

exports.createCoursValidator = [
  body('nom').notEmpty().withMessage('Le nom du cours est obligatoire'),
  body('date').notEmpty().isISO8601().withMessage('Date invalide'),
  body('heure_debut').notEmpty().withMessage('Heure de début obligatoire'),
  body('heure_fin').notEmpty().withMessage('Heure de fin obligatoire'),
  body('filiere_id').isInt().withMessage('La filière est obligatoire')
];

exports.updateCoursValidator = [
  body('nom').optional().notEmpty(),
  body('date').optional().isISO8601(),
  body('heure_debut').optional().notEmpty(),
  body('heure_fin').optional().notEmpty(),
  body('filiere_id').optional().isInt()
];