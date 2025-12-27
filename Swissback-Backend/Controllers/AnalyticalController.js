const Analytical = require("../Query/AnalyticalQuery");

//==> Wrapper for async error handling
const asyncErrHandler = (fn) => (req, res, next) =>
  fn(req, res, next).catch(next);

//==> Count complaints by priority
exports.countByPriority = asyncErrHandler(async (req, res) => {
  const result = await Analytical.countGroupedByField("priority");
  res.status(200).json({
    status: "Success",
    error: "False",
    message: "Count by priority",
    data: result,
  });
});

//==> Count complaints by to_department
exports.countByDepartment = asyncErrHandler(async (req, res) => {
  const result = await Analytical.countGroupedByField("to_department");
  res.status(200).json({
    status: "Success",
    error: "False",
    message: "Count by department",
    data: result,
  });
});

//==> Count complaints by status
exports.countByStatus = asyncErrHandler(async (req, res) => {
  const result = await Analytical.countGroupedByField("status");
  res.status(200).json({
    status: "Success",
    error: "False",
    message: "Count by status",
    data: result,
  });
});

//==> Count complaints by priority between dates
exports.countByPriorityBetweenDates = asyncErrHandler(async (req, res) => {
  const { fromDate, toDate } = req.query;

  if (!fromDate || !toDate) {
    return res.status(400).json({
      status: "Fail",
      error: "True",
      message: "fromDate and toDate query parameters are required",
    });
  }

  const result = await Analytical.countGroupedByFieldBetweenDates(
    "priority",
    fromDate,
    toDate
  );
  res.status(200).json({
    status: "Success",
    error: "False",
    message: `Count by priority between ${fromDate} and ${toDate}`,
    data: result,
  });
});

//==> Count complaints by department between dates
exports.countByDepartmentBetweenDates = asyncErrHandler(async (req, res) => {
  const { fromDate, toDate } = req.query;

  if (!fromDate || !toDate) {
    return res.status(400).json({
      status: "Fail",
      error: "True",
      message: "fromDate and toDate query parameters are required",
    });
  }

  const result = await Analytical.countGroupedByFieldBetweenDates(
    "to_department",
    fromDate,
    toDate
  );
  res.status(200).json({
    status: "Success",
    error: "False",
    message: `Count by department between ${fromDate} and ${toDate}`,
    data: result,
  });
});

//==> Count complaints by status between dates
exports.countByStatusBetweenDates = asyncErrHandler(async (req, res) => {
  const { fromDate, toDate } = req.query;

  if (!fromDate || !toDate) {
    return res.status(400).json({
      status: "Fail",
      error: "True",
      message: "fromDate and toDate query parameters are required",
    });
  }

  const result = await Analytical.countGroupedByFieldBetweenDates(
    "status",
    fromDate,
    toDate
  );
  res.status(200).json({
    status: "Success",
    error: "False",
    message: `Count by status between ${fromDate} and ${toDate}`,
    data: result,
  });
});

//==============================================================
//==> Exported function to emit all counts via socket
//==============================================================
exports.emitUpdatedCounts = async (app) => {
  const io = app.get("io");

  const [priority, department, status] = await Promise.all([
    Analytical.countGroupedByField("priority"),
    Analytical.countGroupedByField("to_department"),
    Analytical.countGroupedByField("status"),
  ]);

  io.emit("complaint-counts-updated", {
    priority,
    department,
    status,
  });
};
