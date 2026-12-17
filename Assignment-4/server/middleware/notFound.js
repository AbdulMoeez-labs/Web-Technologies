// runs when no /api route matched, sends JSON instead of Express's html page
function notFound(req, res) {
  res.status(404).json({ message: "Route not found: " + req.method + " " + req.originalUrl });
}

module.exports = notFound;
