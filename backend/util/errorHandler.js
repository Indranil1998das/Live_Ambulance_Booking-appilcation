class ErrorHandler extends Error {
   constructor(statusCode, message) {
      super(message);
      this.statusCode = statusCode;
      this.isOperational = true;
      this.name = message.name;
      Error.captureStackTrace(this, this.constructor);
   }
};

//const error = new CustomError('some error message', 404)
module.exports = ErrorHandler;