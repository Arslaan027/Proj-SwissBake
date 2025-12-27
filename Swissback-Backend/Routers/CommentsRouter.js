const express = require("express");
const router = express.Router();
const CommentsController = require("../Controllers/CommentsController");
const verifyToken = require("../Middleware/verifyToken");

router.post("/", verifyToken, CommentsController.createComment);
router.get(
  "/by-complaint",
  verifyToken,
  CommentsController.getCommentsByComplaintId
);
router.get(
  "/by-user",
  verifyToken,
  CommentsController.getCommentsByCommentedBy
);

router.put("/update", verifyToken, CommentsController.updateComment);

module.exports = router;
