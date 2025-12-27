//==> Sends detailed error response for development
const devEnvironment = (res, error) => {
  res.status(error.statusCode).json({
    statusCode: error.statusCode,
    status: error.status,
    message: error.message,
  });
};

//==> Sends limited error response for production
const prodEnvironment = (res, error) => {
  if (error.isOperational) {
    //==> Operational (known) error: send safe details
    res.status(error.statusCode).json({
      statusCode: error.statusCode,
      status: error.status,
    });
  } else {
    //==> Unknown or programming error: send generic message
    res.status(500).json({
      status: "error",
      message: "Something went wrong! Please try again later",
    });
  }
};

//==> Global error handling middleware for all routes
exports.globalErrorHandler = (error, req, res, next) => {
  error.statusCode = error.statusCode || 500;
  error.status = error.status || "error";

  //==> Use different error responses based on environment
  if (process.env.NODE_ENV === "development") {
    devEnvironment(res, error);
  } else if (process.env.NODE_ENV === "production") {
    prodEnvironment(res, error);
  } else {
    devEnvironment(res, error); //==> Default to dev format if environment not set
  }
};
