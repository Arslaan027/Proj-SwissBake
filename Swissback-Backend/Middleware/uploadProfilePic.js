const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure ProfilePics folder exists
const dir = path.join(__dirname, "..", "ProfilePics");
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const email = req.body.email;
    const ext = path.extname(file.originalname);
    cb(null, `${email}${ext}`);
  },
});

const uploadProfilePicture = multer({
  storage,
  fileFilter: function (req, file, cb) {
    // Accept images only
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed!"));
    }
    cb(null, true);
  },
});

module.exports = uploadProfilePicture;
