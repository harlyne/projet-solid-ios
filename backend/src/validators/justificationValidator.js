const { body } = require('express-validator');
const JustificationStatusEnum = require('../utils/justificationStatusEnum');

exports.createJustificationValidator = [
  body('absence_id').isInt().withMessage('ID absence invalide'),
  body('motif').notEmpty().withMessage('Le motif est obligatoire'),
];

exports.updateJustificationValidator = [
  // L'admin ne devrait pouvoir modifier que le statut.
  body('statut')
    .notEmpty()
    .isIn(Object.values(JustificationStatusEnum))
    .withMessage(`Statut doit être ${Object.values(JustificationStatusEnum).join(', ')}`)
];