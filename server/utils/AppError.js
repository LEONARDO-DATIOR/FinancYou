class AppError extends Error {
  constructor(statusCode, message, cause) {
    super(message, { cause });
    this.name = "AppError";
    this.statusCode = statusCode;
  }
}

module.exports = AppError;
