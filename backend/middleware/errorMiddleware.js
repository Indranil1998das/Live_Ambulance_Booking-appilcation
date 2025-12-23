const ErrorHandler = require("../util/errorHandler");

const castErrorHandler = (err) => {
  const msg = `Invalid value for ${err.path}: ${err.value}!`
  return new ErrorHandler(400, msg);
}

const referenceErrorHandler = (err) => {
  const msg = `Invalid value found inside of the code`
  return new ErrorHandler(400, msg);
}

const duplicateKeyErrorHandler = (err) => {
  const name = err.keyValue.name;
  const msg = `There is already a movie with name ${name}. Please use another name!`;
  return new ErrorHandler(400, msg);
}

const validationErrorHandler = (err) => {
  const errors = Object.values(err.errors).map(val => val.message);
  const errorMessages = errors.join('. ');
  const msg = `Invalid input data: ${errorMessages}`;
  return new ErrorHandler(400, msg);
}


const devErrors = (res, err) => {
  return res.status(err.statusCode).json({
    message: err.message,
    stackTrace: err.stack,
    error: err
  });
}
const prodError = (res, err) => {
  if (err.isOperational) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message
    });
  } else {
    res.status(500).json({
      success: false,
      message: 'Something went wrong! Please try again later.'
    })
  }
}

const errorMiddleware = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal Server Error";
  if (process.env.NODE_ENV === "development") {
    devErrors(res, err);
  } else if (process.env.NODE_ENV === "production") {
    if (err.name === 'CastError') err = castErrorHandler(err);
    if (err.name === 'ReferenceError') err = referenceErrorHandler(err);
    if (err.code === 11000) err = duplicateKeyErrorHandler(err);
    if (err.name === 'ValidationError') err = validationErrorHandler(err);
    prodError(res, err);
  }
}

module.exports = errorMiddleware;