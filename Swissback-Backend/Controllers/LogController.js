const Log = require("../Query/LogQuery");

const asyncErrHandler = (fn) => (req, res, next) =>
  fn(req, res, next).catch(next);

//==> Allowed department values
const ALLOWED_DEPARTMENTS = [
  "Sales",
  "Marketing",
  "IT",
  "R&D",
  "Logistic",
  "Warehouse",
  "Accounts",
  "HR",
];

// ==> Create a log entry
exports.createLog = asyncErrHandler(async (req, res) => {
  const {
    complaintId,
    generatedBy,
    actionType,
    logMsg,
    department,
    CreateByUserName,
  } = req.body;

  //==> Basic required-fields check
  if (!complaintId || !generatedBy || !actionType || !logMsg) {
    return res.status(400).json({
      message:
        "Fields complaintId, generatedBy, actionType and logMsg are required",
    });
  }

  //==> Enum validation for department
  if (department && !ALLOWED_DEPARTMENTS.includes(department)) {
    return res.status(400).json({
      message: `Invalid department '${department}'. Allowed values are: ${ALLOWED_DEPARTMENTS.join(
        ", "
      )}.`,
    });
  }

  await Log.create({
    complaintId,
    generatedBy,
    actionType,
    logMsg,
    department,
    CreateByUserName,
  });

  res.status(201).json({ message: "Log created successfully" });
});

// ==> Get all logs
exports.getAllLogs = asyncErrHandler(async (req, res) => {
  const logs = await Log.findAll();
  res.status(200).json({ status: "Success", error: "False", logs });
});

// ==> Get logs by department
exports.getLogsByDepartment = asyncErrHandler(async (req, res) => {
  const { department } = req.query;

  //==> Enum validation on route-param too
  if (!ALLOWED_DEPARTMENTS.includes(department)) {
    return res.status(400).json({
      message: `Invalid department '${department}'. Allowed values are: ${ALLOWED_DEPARTMENTS.join(
        ", "
      )}.`,
    });
  }

  const logs = await Log.findByDepartment(department);
  res.status(200).json({ status: "Success", error: "False", logs });
});

// ==> Get logs by generatedBy (employee or user who generated the log)
exports.getLogsByGeneratedBy = asyncErrHandler(async (req, res) => {
  const { generatedBy } = req.query;

  if (!generatedBy) {
    return res
      .status(400)
      .json({ message: "generatedBy parameter is required" });
  }

  const logs = await Log.findByGeneratedBy(generatedBy);
  res.status(200).json({ status: "Success", error: "False", logs });
});

// ==> Get logs by complaintId
exports.getLogsByComplaintId = asyncErrHandler(async (req, res) => {
  const { complaintId } = req.query;

  if (!complaintId) {
    return res
      .status(400)
      .json({ message: "complaintId parameter is required" });
  }

  const logs = await Log.findByComplaintId(complaintId);
  res.status(200).json({ status: "Success", error: "False", logs });
});
