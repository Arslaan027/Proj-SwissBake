const express = require("express");
const router = express.Router();
const ComplaintController = require("../Controllers/ComplaintController");
const verifyToken = require("../Middleware/verifyToken");
const uploadComplaintFiles = require("../Middleware/fileUpload");

// Create complaint
router.post("/", verifyToken, ComplaintController.createComplaint);

// Upload files
router.post(
  "/upload-files",
  verifyToken,
  uploadComplaintFiles.array("files", 5),
  ComplaintController.uploadComplaintFiles
);

// Get all complaints
router.get("/", verifyToken, ComplaintController.getAllComplaints);

// Get complaint by ID
router.get("/", verifyToken, ComplaintController.getComplaintById);

// Get complaint stats by user
router.get(
  "/user-full-stats",
  verifyToken,
  ComplaintController.getUserComplaintStatsWithTasks
);

// Update complaint
router.put("/", verifyToken, ComplaintController.updateComplaint);

// Delete complaint
router.delete("/", verifyToken, ComplaintController.deleteComplaint);

// by-status
router.get("/by-status", ComplaintController.getComplaintsByStatus);

// by-priority
router.get("/by-priority", ComplaintController.getComplaintsByPriority);

module.exports = router;
