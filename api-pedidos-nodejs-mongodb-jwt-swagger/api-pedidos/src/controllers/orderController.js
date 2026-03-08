const orderService = require('../services/orderService');

async function createOrder(req, res, next) {
  try {
    const result = await orderService.createOrder(req);
    return res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

async function getOrderById(req, res, next) {
  try {
    const result = await orderService.getOrderById(req);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

async function listOrders(req, res, next) {
  try {
    const result = await orderService.listOrders();
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

async function updateOrder(req, res, next) {
  try {
    const result = await orderService.updateOrder(req);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

async function deleteOrder(req, res, next) {
  try {
    const result = await orderService.deleteOrder(req);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createOrder,
  getOrderById,
  listOrders,
  updateOrder,
  deleteOrder
};
