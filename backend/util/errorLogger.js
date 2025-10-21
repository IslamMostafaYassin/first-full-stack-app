function logError(err, location) {
  console.error(`[${location}] ${err.message}`);
  if (process.env.NODE_ENV !== "production") {
    console.error(err.stack);
  }
}

export default logError;
