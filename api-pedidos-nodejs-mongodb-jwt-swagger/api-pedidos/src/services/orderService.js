const { validationResult } = require('express-validator');
const Order = require('../models/Order');
const ApiError = require('../utils/ApiError');
const { mapRequestToOrder, mapOrderToResponse } = require('../utils/mapper');

function validateRequest(req) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    throw new ApiError(400, JSON.stringify(errors.array()));
  }
}

async function createOrder(req) {
  validateRequest(req);

  const mappedData = mapRequestToOrder(req.body);

  const existingOrder = await Order.findOne({ orderId: mappedData.orderId });
  if (existingOrder) {
    throw new ApiError(409, 'Já existe um pedido com esse número.');
  }

  const order = await Order.create(mappedData);
  return mapOrderToResponse(order);
}

async function getOrderById(req) {
  validateRequest(req);

  const order = await Order.findOne({ orderId: req.params.orderId });
  if (!order) {
    throw new ApiError(404, 'Pedido não encontrado.');
  }

  return mapOrderToResponse(order);
}

async function listOrders() {
  const orders = await Order.find().sort({ creationDate: -1 });
  return orders.map(mapOrderToResponse);
}

async function updateOrder(req) {
  validateRequest(req);

  const existingOrder = await Order.findOne({ orderId: req.params.orderId });
  if (!existingOrder) {
    throw new ApiError(404, 'Pedido não encontrado para atualização.');
  }

  const mappedData = mapRequestToOrder(req.body);
  mappedData.orderId = req.params.orderId;

  const order = await Order.findOneAndUpdate(
    { orderId: req.params.orderId },
    mappedData,
    { new: true, runValidators: true }
  );

  return mapOrderToResponse(order);
}

async function deleteOrder(req) {
  validateRequest(req);

  const order = await Order.findOneAndDelete({ orderId: req.params.orderId });

  if (!order) {
    throw new ApiError(404, 'Pedido não encontrado para exclusão.');
  }

  return {
    message: 'Pedido deletado com sucesso.'
  };
}

module.exports = {
  createOrder,
  getOrderById,
  listOrders,
  updateOrder,
  deleteOrder
};
