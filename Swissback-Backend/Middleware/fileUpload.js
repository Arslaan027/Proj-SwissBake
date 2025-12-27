const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const complaint_ref_id = req.query.complaintId;
    if (!complaint_ref_id) {
      return cb(new Error("Missing complaintId in query"), null);
    }

    const uploadPath = path.join(
      __dirname,
      "..",
      "UploadedFiles",
      complaint_ref_id
    );
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });
module.exports = upload;
