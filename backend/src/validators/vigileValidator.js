const { body } = require('express-validator');

exports.createVigileValidator = [
  body('nom').notEmpty().withMessage('Le nom est obligatoire'),
  body('prenom').notEmpty().withMessage('Le prénom est obligatoire'),
  body('email').isEmail().withMessage('Email invalide'),
  body('password').isLength({ min: 6 }).withMessage('Mot de passe trop court'),
  body('matricule').notEmpty().withMessage('Le matricule est obligatoire')
];

exports.updateVigileValidator = [
  body('nom').optional().notEmpty(),
  body('prenom').optional().notEmpty(),
  body('email').optional().isEmail(),
  body('password').optional().isLength({ min: 6 }),
  body('matricule').optional().notEmpty()
];