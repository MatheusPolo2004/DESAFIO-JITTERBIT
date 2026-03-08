const { body, param } = require('express-validator');

const createOrderValidation = [
  body('numeroPedido')
    .notEmpty()
    .withMessage('numeroPedido é obrigatório.')
    .isString()
    .withMessage('numeroPedido deve ser uma string.'),

  body('valorTotal')
    .notEmpty()
    .withMessage('valorTotal é obrigatório.')
    .isNumeric()
    .withMessage('valorTotal deve ser numérico.'),

  body('dataCriacao')
    .notEmpty()
    .withMessage('dataCriacao é obrigatória.')
    .isISO8601()
    .withMessage('dataCriacao deve estar em formato de data válido.'),

  body('items')
    .isArray({ min: 1 })
    .withMessage('items deve ser um array com pelo menos um item.'),

  body('items.*.idItem')
    .notEmpty()
    .withMessage('idItem é obrigatório.')
    .isNumeric()
    .withMessage('idItem deve ser numérico.'),

  body('items.*.quantidadeItem')
    .notEmpty()
    .withMessage('quantidadeItem é obrigatório.')
    .isInt({ min: 1 })
    .withMessage('quantidadeItem deve ser inteiro maior que zero.'),

  body('items.*.valorItem')
    .notEmpty()
    .withMessage('valorItem é obrigatório.')
    .isNumeric()
    .withMessage('valorItem deve ser numérico.')
];

const orderIdParamValidation = [
  param('orderId')
    .notEmpty()
    .withMessage('O parâmetro orderId é obrigatório.')
    .isString()
    .withMessage('orderId deve ser uma string.')
];

module.exports = {
  createOrderValidation,
  orderIdParamValidation
};
