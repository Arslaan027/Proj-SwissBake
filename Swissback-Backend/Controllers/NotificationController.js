const {
  Notification,
  NotificationRead,
} = require("../Query/NotificationQuery");

const asyncErrHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// ==> Create a notification
exports.createNotification = asyncErrHandler(async (req, res) => {
  const { createdBy, forDept, message, complaint_ref_id } = req.body;

  if (!createdBy || !message) {
    return res.status(400).json({
      message: "Fields createdBy and message are required",
    });
  }

  await Notification.create({ createdBy, forDept, message, complaint_ref_id });
  res.status(201).json({ message: "Notification created successfully" });
});

// ==> Get all notifications (optional forDept filter)
exports.getAllNotifications = asyncErrHandler(async (req, res) => {
  const { forDept } = req.query;
  const notifications = await Notification.findAll(forDept);
  res.status(200).json({ status: "Success", error: "False", notifications });
});

// ==> Mark notification as read by user
exports.markNotificationAsRead = asyncErrHandler(async (req, res) => {
  const { notification_id } = req.query;
  const { user_email } = req.body;

  if (!user_email) {
    return res.status(400).json({ message: "user_email is required" });
  }

  await NotificationRead.markAsRead({ notification_id, user_email });
  res.status(200).json({
    status: "Success",
    error: "False",
    message: "Notification marked as read",
  });
});

// ==> Get read notifications by user
exports.getUserReadNotifications = asyncErrHandler(async (req, res) => {
  const { user_email } = req.query;

  if (!user_email) {
    return res.status(400).json({ message: "user_email is required" });
  }

  const readNotifications = await NotificationRead.getReadByUser(user_email);
  res
    .status(200)
    .json({ status: "Success", error: "False", readNotifications });
});
