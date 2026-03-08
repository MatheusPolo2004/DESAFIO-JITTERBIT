function errorMiddleware(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  let message = err.message || 'Erro interno do servidor.';
  try {
    const parsed = JSON.parse(message);
    message = parsed;
  } catch (_) {}

  return res.status(statusCode).json({
    error: true,
    message
  });
}

module.exports = errorMiddleware;
