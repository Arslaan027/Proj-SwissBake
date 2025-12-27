const Comment = require("../Query/CommentsQuery");
const Complaint = require("../Query/ComplaintQuery");
const Log = require("../Query/LogQuery");
const asyncErrHandler = (fn) => (req, res, next) =>
  fn(req, res, next).catch(next);

// ==> Create a comment
exports.createComment = asyncErrHandler(async (req, res) => {
  const { complaint_id, mention, comment_text } = req.body;
  const commentedBy = req.user.email;
  const usersDepartment = req.user.department;

  console.log(commentedBy);
  if (!complaint_id || !comment_text) {
    return res.status(400).json({
      message:
        "Fields commentedBy, complaint_id, and comment_text are required",
    });
  }

  // 1. Create the comment
  await Comment.create({ commentedBy, complaint_id, mention, comment_text });

  // 2. Fetch complaint to get reference details
  const complaint = await Complaint.findBycomplaintId(complaint_id);
  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }
  const userName = req.user.name;
  // 3. Log comment creation
  await Log.create({
    complaintId: complaint_id,
    CreateByUserName: userName,
    generatedBy: commentedBy,
    actionType: "Comment Created",
    logMsg: `New comment added on complaint '${complaint.title}' by ${commentedBy}: "${comment_text}"`,
    department: usersDepartment || "General",
  });

  // 4. Emit socket notification
  const assignedTo = complaint.assigned_to_user_id;
  const io = req.app.get("io");

  io.to(assignedTo).emit("newComment", {
    title: "New Comment on Complaint",
    message: `${commentedBy} added a comment ${comment_text} .`,
    complaint_id,
    comment_text,
  });

  res.status(201).json({ message: "Comment added and notification sent" });
});

// ==> Get comments by complaint_id
exports.getCommentsByComplaintId = asyncErrHandler(async (req, res) => {
  const { complaint_id } = req.query;

  if (!complaint_id) {
    return res
      .status(400)
      .json({ message: "complaint_id parameter is required" });
  }

  const comments = await Comment.findByComplaintId(complaint_id);
  res.status(200).json({ status: "Success", error: "False", comments });
});

// ==> Get comments by commentedBy (user who commented)
exports.getCommentsByCommentedBy = asyncErrHandler(async (req, res) => {
  const { commentedBy } = req.query;

  if (!commentedBy) {
    return res
      .status(400)
      .json({ message: "commentedBy parameter is required" });
  }

  const comments = await Comment.findByCommentedBy(commentedBy);
  res.status(200).json({ status: "Success", error: "False", comments });
});

// ==> Update a comment
exports.updateComment = asyncErrHandler(async (req, res) => {
  const { comment_id, comment_text } = req.body;
  const commentedBy = req.user.email;
  const userName = req.user.name;
  // console.log({ user });
  if (!comment_id || !comment_text) {
    return res.status(400).json({
      message: "Fields comment_id, updatedBy, and comment_text are required",
    });
  }

  // 1. Check if comment exists
  const comment = await Comment.findById(comment_id);
  if (!comment) {
    return res.status(404).json({ message: "Comment not found" });
  }

  // 2. Update comment
  await Comment.updateTextById(comment_id, comment_text);

  // 3. Fetch related complaint
  const complaint = await Complaint.findBycomplaintId(comment.complaint_id);

  // 4. Log the update
  await Log.create({
    complaintId: comment.complaint_id,
    CreateByUserName: userName,
    generatedBy: commentedBy,
    actionType: "Comment Updated",
    logMsg: `Comment updated on complaint '${
      complaint?.title || "Unknown"
    }' by ${commentedBy}: "${comment_text}"`,
    department: complaint?.from_department || "General",
  });

  res.status(200).json({ message: "Comment updated successfully" });
});
