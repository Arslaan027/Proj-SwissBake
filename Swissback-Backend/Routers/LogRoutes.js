const express = require("express");
const router = express.Router();
const LogController = require("../Controllers/LogController");
const verifyToken = require("../Middleware/verifyToken");

// Create a new log
router.post("/create", verifyToken, LogController.createLog);

// Get all logs
router.get("/all", verifyToken, LogController.getAllLogs);

// Get logs by department
router.get("/department", verifyToken, LogController.getLogsByDepartment);

//==> Get logs by generatedBy
router.get("/generatedBy", verifyToken, LogController.getLogsByGeneratedBy);

//==> Get logs by complaintId
router.get("/complaintId", verifyToken, LogController.getLogsByComplaintId);

module.exports = router;
