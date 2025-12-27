//==> Middleware to allow only Admins to proceed
function checkAdminAuth(req, res, next) {
  const user = req.user;

  //==> Check if user exists and has Admin role
  if (!user || user.role !== "Admin") {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }

  //==> User is Admin, proceed to next middleware/controller
  next();
}

module.exports = checkAdminAuth;
