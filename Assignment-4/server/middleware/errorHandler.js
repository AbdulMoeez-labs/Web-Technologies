// last middleware: catches errors so the api always answers in JSON
// (express knows it is an error handler because it has 4 parameters)
function errorHandler(err, req, res, next) {
  // express.json() could not read the body, e.g. a missing quote
  if (err.type == "entity.parse.failed") {
    return res.status(400).json({ message: "Request body is not valid JSON" });
  }

  console.log("Server error:", err.message);
  res.status(500).json({ message: "Something went wrong on the server" });
}

module.exports = errorHandler;
