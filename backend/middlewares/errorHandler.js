export default function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  console.error(`[${req.method}] ${req.url} ${status} ${err.message}`);
  return res.status(status).send({
    success: false,
    message: error.message,
  });
}
