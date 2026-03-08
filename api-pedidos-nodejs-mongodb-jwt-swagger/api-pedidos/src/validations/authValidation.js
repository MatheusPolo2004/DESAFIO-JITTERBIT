const { body } = require('express-validator');

const registerValidation = [
  body('name').notEmpty().withMessage('name é obrigatório.'),
  body('email')
    .notEmpty()
    .withMessage('email é obrigatório.')
    .isEmail()
    .withMessage('email inválido.'),
  body('password')
    .notEmpty()
    .withMessage('password é obrigatória.')
    .isLength({ min: 6 })
    .withMessage('password deve ter no mínimo 6 caracteres.')
];

const loginValidation = [
  body('email')
    .notEmpty()
    .withMessage('email é obrigatório.')
    .isEmail()
    .withMessage('email inválido.'),
  body('password').notEmpty().withMessage('password é obrigatória.')
];

module.exports = {
  registerValidation,
  loginValidation
};
