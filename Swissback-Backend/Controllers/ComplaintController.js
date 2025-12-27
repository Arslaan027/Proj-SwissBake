const Complaint = require("../Query/ComplaintQuery");
const { emitUpdatedCounts } = require("./AnalyticalController");
const Log = require("../Query/LogQuery");

//==> Wrapper for async error handling
const asyncErrHandler = (fn) => (req, res, next) =>
  fn(req, res, next).catch(next);

//==> Register a new complaint
exports.createComplaint = asyncErrHandler(async (req, res) => {
  const data = req.body;

  if (!data.empId || !data.title || !data.created_by_user_id) {
    return res
      .status(400)
      .json({ message: "empId, title, and created_by_user_id are required" });
  }

  const result = await Complaint.create(data);
  // const dept = data.from_department;
  const userDept = req.user.department;
  // console.log(userDept);
  const generatedBy = req.user.email;
  const generatedByUserName = req.user.name;

  //==> Create log
  await Log.create({
    complaintId: result.complaint_ref_id,
    CreateByUserName: generatedByUserName,
    generatedBy: generatedBy,
    actionType: "Complaint Created",
    logMsg: `Complaint titled ${data.title} created for ${data.description}`,
    department: userDept || "General",
  });

  //==> Emit real-time update
  await emitUpdatedCounts(req.app);
  res.status(201).json({
    message: "Complaint created successfully",
    complaint_ref_id: result.complaint_ref_id,
  });
});

//==> Get all complaints
exports.getAllComplaints = asyncErrHandler(async (req, res) => {
  const complaints = await Complaint.findAll();
  res.status(200).json({ status: "Success", error: "False", complaints });
});

//==> Get complaint by complaint_ref_id
exports.getComplaintById = asyncErrHandler(async (req, res) => {
  const { complaintId } = req.query;

  if (!complaintId) {
    return res
      .status(400)
      .json({ message: "complaintId query param is required" });
  }
  const complaint = await Complaint.findBycomplaintId(complaintId);

  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  res.status(200).json({ status: "Success", error: "False", complaint });
});

exports.updateComplaint = asyncErrHandler(async (req, res) => {
  const { complaintId } = req.query;
  const { status, action_details } = req.body;

  const complaint = await Complaint.findBycomplaintId(complaintId);
  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  const now = new Date();
  let resolved_at = null;
  let closed_at = null;
  let in_progress_at = null;
  let timestampMsg = "";

  if (status === "Resolved") {
    resolved_at = now;
    timestampMsg = ` at ${resolved_at.toLocaleString()}`;
  } else if (status === "Closed") {
    closed_at = now;
    timestampMsg = ` at ${closed_at.toLocaleString()}`;
  } else if (status === "In Progress") {
    in_progress_at = now;
    timestampMsg = ` at ${in_progress_at.toLocaleString()}`;
  }

  await Complaint.updateStatusAndAction(complaintId, {
    status,
    action_details,
    resolved_at,
    closed_at,
    in_progress_at,
  });
  const generatedByUserName = req.user.name;
  const generatedBy = req.user.email;
  const userDept = req.user.department;
  await Log.create({
    complaintId,
    CreateByUserName: generatedByUserName,
    generatedBy: generatedBy,
    actionType: "Complaint Updated",
    logMsg: `Status updated to '${status}'${timestampMsg}.`,
    department: userDept || "General",
  });

  res.status(200).json({ message: "Complaint updated successfully" });
});

//==> Delete complaint
exports.deleteComplaint = asyncErrHandler(async (req, res) => {
  const { complaintId } = req.query;

  const complaint = await Complaint.findBycomplaintId(complaintId);
  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  const generatedByUserName = req.user.name;
  const generatedBy = req.user.email;
  console.log(req.user);
  // Create log before deletion
  await Log.create({
    complaintId,
    CreateByUserName: generatedByUserName,
    generatedBy: generatedBy,
    actionType: "Complaint Deleted",
    logMsg: `Complaint with complaintId: '${complaintId}' deleted.`,
    department: complaint.from_department || "General",
  });

  // Now delete the complaint
  await Complaint.deleteBycomplaintId(complaintId);

  res.status(200).json({ message: "Complaint deleted successfully" });
});

//==> Get complaint stats + task lists for a user
exports.getUserComplaintStatsWithTasks = asyncErrHandler(async (req, res) => {
  const { userId } = req.query; // userId is now email
  if (!userId) {
    return res.status(400).json({ message: "User ID is required" });
  }

  const assignedToUserTasks = await Complaint.getByAssignedToUser(userId);
  const assignedByUserTasks = await Complaint.getByCreatedByUser(userId);

  res.status(200).json({
    status: "Success",
    error: "False",
    assigned_to_me_count: assignedToUserTasks.length,
    assigned_by_me_count: assignedByUserTasks.length,
    assigned_to_me_complaints: assignedToUserTasks,
    assigned_by_me_complaints: assignedByUserTasks,
  });
});

exports.uploadComplaintFiles = asyncErrHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ message: "No files uploaded" });
  }

  res.status(200).json({
    message: "Files uploaded successfully",
    files: req.files.map((f) => f.filename),
  });
});

//==> Get complaints by status
exports.getComplaintsByStatus = asyncErrHandler(async (req, res) => {
  const { status } = req.query;

  if (!status) {
    return res.status(400).json({ message: "Status query param is required" });
  }

  const complaints = await Complaint.findByStatus(status);

  res.status(200).json({
    status: "Success",
    error: "False",
    complaints,
  });
});

//==> Get complaints by priority
exports.getComplaintsByPriority = asyncErrHandler(async (req, res) => {
  const { priority } = req.query;

  if (!priority) {
    return res
      .status(400)
      .json({ message: "Priority query param is required" });
  }

  const complaints = await Complaint.findByPriority(priority);

  res.status(200).json({
    status: "Success",
    error: "False",
    complaints,
  });
});
