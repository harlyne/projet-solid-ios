const { body } = require('express-validator');

exports.createFiliereValidator = [
  body('nom').notEmpty().withMessage('Le nom de la filière est obligatoire')
];

exports.updateFiliereValidator = [
  body('nom').optional().notEmpty()
];