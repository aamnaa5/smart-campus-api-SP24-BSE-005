// Central error handler. Express recognises it by its four parameters.
function errorHandler(err, req, res, _next) {
   if (err.name === 'CastError' && err.kind === 'ObjectId') {
    return res.status(400).json({ message: 'Invalid ID format' });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: 'Duplicate value conflict' });
  }
  const status = err.status || err.statusCode || 500;

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    message: err.message,
    stack: err.stack,
  });
}

module.exports = errorHandler;
