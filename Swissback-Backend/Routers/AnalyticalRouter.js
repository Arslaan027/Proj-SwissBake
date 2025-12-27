const express = require("express");
const router = express.Router();

const AnalyticalController = require("../Controllers/AnalyticalController");
const verifyToken = require("../Middleware/verifyToken");

//==> Count by priority
router.get("/priority", verifyToken, AnalyticalController.countByPriority);

//==> Count by to_department
router.get("/department", verifyToken, AnalyticalController.countByDepartment);

//==> Count by status
router.get("/status", verifyToken, AnalyticalController.countByStatus);

router.get(
  "/priority/date-range",
  verifyToken,
  AnalyticalController.countByPriorityBetweenDates
);

router.get(
  "/department/date-range",
  verifyToken,
  AnalyticalController.countByDepartmentBetweenDates
);

router.get(
  "/status/date-range",
  verifyToken,
  AnalyticalController.countByStatusBetweenDates
);

module.exports = router;
