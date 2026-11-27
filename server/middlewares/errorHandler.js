function errorHandler(error, _request, response, _next) {
  const statusCode = error.statusCode || 500;

  if (statusCode >= 500) {
    console.error("Erro na API:", error.cause?.message || error.message);
  }

  return response.status(statusCode).json({
    error: error.message,
  });
}

module.exports = errorHandler;
