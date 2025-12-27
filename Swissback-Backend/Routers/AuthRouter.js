const express = require("express");
const AuthController = require("../Controllers/AuthControllers");
const { authLimiter } = require("../Middleware/AuthRateLimiter");
const { failedLoginLimiter } = require("../Middleware/FailedLoginAttempts");
const verifyToken = require("../Middleware/verifyToken");
const checkAdminAuth = require("../Middleware/checkAdminAuth");
const router = express.Router();
const uploadProfilePic = require("../Middleware/uploadProfilePic");

router.post(
  "/register",
  uploadProfilePic.single("profile_picture"),
  AuthController.register
);
router.post(
  "/login",
  //  authLimiter,
  //  failedLoginLimiter,
  AuthController.login
);
router.put(
  "/update-password",
  verifyToken,
  checkAdminAuth,
  AuthController.updateAnyUserPassword
);

router.get("/users/by-department", AuthController.getUsersByDepartment);
// Fetch all users
router.get("/all-Users", AuthController.getAllUsers);

// Edit a user by empId
router.put("/edit-Users/:empId", AuthController.editUser);

// Delete a user by empId
router.delete("/delete-Users/:empId", AuthController.deleteUser);

router.get("/user/:empId", AuthController.getSingleUserByEmpId);

module.exports = router;
