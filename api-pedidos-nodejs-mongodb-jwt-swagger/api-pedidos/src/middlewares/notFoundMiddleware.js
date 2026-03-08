function notFoundMiddleware(req, res) {
  return res.status(404).json({
    error: true,
    message: 'Rota não encontrada.'
  });
}

module.exports = notFoundMiddleware;
