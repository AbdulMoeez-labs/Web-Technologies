// custom middleware: only lets the request through if it has a valid login token
const jwt = require("jsonwebtoken");

function protect(req, res, next) {
  // frontend sends:  Authorization: Bearer <token>
  let header = req.headers.authorization || "";

  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Please log in first" });
  }

  let token = header.split(" ")[1];

  try {
    // checks the signature and the expiry date, throws an error if either is wrong
    let data = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = data.id; // now the controller knows who is logged in
    next();
  } catch (error) {
    return res.status(401).json({ message: "Your login is invalid or has expired, please log in again" });
  }
}

module.exports = protect;
