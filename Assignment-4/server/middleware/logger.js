// custom middleware: prints every request with its status code and time taken
function logger(req, res, next) {
  let start = Date.now();

  // "finish" runs after the response is sent, so we know the status code
  res.on("finish", () => {
    let time = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${time} ms)`);
  });

  next(); // pass the request on to the next middleware / route
}

module.exports = logger;
