const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Chukicha MongoDB ID format (ObjectId nahi)
  if (err.name === 'CastError') {
    statusCode = 404;
    message = 'Record not found';
  }

  if (process.env.NODE_ENV !== 'production') {
    console.error(err);
  }

  res.status(statusCode).json({ success: false, message });
};

module.exports = errorHandler;