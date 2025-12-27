const express = require("express");
const router = express.Router();

const notificationController = require("../Controllers/NotificationController");
const verifyToken = require("../Middleware/verifyToken");

//==> Create a notification
router.post("/", verifyToken, notificationController.createNotification);

//==> Get all notifications (optional forDept filter by query param)
router.get("/", verifyToken, notificationController.getAllNotifications);

//==> Mark notification as read by user
router.put("/read", verifyToken, notificationController.markNotificationAsRead);

//==> Get read notifications by user (user_email as query param)
router.get(
  "/notification/read",
  verifyToken,
  notificationController.getUserReadNotifications
);

module.exports = router;
