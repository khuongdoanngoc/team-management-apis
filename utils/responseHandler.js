// Response handler utility
const sendSuccess = (res, statusCode = 200, message = 'Success', data = null) => {
  return res.status(statusCode).json({
    statusCode,
    message,
    data
  });
};

const sendError = (res, statusCode = 500, message = 'Internal server error', data = null) => {
  return res.status(statusCode).json({
    statusCode,
    message,
    data
  });
};

module.exports = {
  sendSuccess,
  sendError
};

