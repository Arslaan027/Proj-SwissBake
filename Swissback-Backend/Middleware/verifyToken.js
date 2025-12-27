const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  //==> Check if Authorization header exists and starts with Bearer
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  //==> Extract token from header
  const token = authHeader.split(" ")[1];

  try {
    //==> Verify token using secret key
    const decoded = jwt.verify(token, process.env.SECRETKEY);

    //==> Attach decoded user info to request
    req.user = decoded;

    //==> Proceed to next middleware
    next();
  } catch (err) {
    //==> Handle invalid or expired token
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}

module.exports = verifyToken;
