const User = require("../Query/AuthQuery");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const {
  recordFailedAttempt,
  resetFailedAttempts,
} = require("../Middleware/FailedLoginAttempts");

//==> Wraps async functions to catch errors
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

//==> Register user
exports.register = asyncErrHandler(async (req, res) => {
  const { empId, name, email, department, role, designation, password } =
    req.body;

  //==> Validate department
  if (!ALLOWED_DEPARTMENTS.includes(department)) {
    return res.status(400).json({
      message: `Invalid department. Allowed values are: ${ALLOWED_DEPARTMENTS.join(
        ", "
      )}`,
    });
  }

  //==> Check if user already exists
  if (await User.findByEmail(email)) {
    return res.status(409).json({ message: "User already exists" });
  }

  //==> Create user
  await User.create({
    empId,
    name,
    email,
    department,
    role,
    designation,
    password,
  });

  res.status(201).json({ message: "User registered successfully" });
});

//==> Login user
exports.login = asyncErrHandler(async (req, res) => {
  const { email, password } = req.body;
  const identifier = req.identifier; // from failedLoginLimiter middleware

  const user = await User.findByEmail(email);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    //==> Record failed attempt for this identifier (IP or email)
    recordFailedAttempt(identifier);
    return res.status(401).json({ message: "Invalid credentials" });
  }

  //==> Successful login: reset failed attempts
  resetFailedAttempts(identifier);

  const token = jwt.sign(
    {
      empId: user.empId,
      name: user.name,
      role: user.role,
      department: user.department,
      email: user.email,
    },
    process.env.SECRETKEY,
    { expiresIn: "8h" }
  );

  res.status(200).json({
    message: "Login successful",
    token,
    user: {
      empId: user.empId,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
    },
  });
});

//==> Admin can update any user's password by empId
exports.updateAnyUserPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  //==> Validate required fields
  if (!email || !newPassword) {
    return res.status(400).json({ message: "email and newPassword required" });
  }

  //==> Hash the new password
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  //==> Update password in database using email
  const result = await User.updatePasswordByEmail(email, hashedPassword);

  //==> Check if update affected any rows (i.e., user exists)
  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "User not found" });
  }

  //==> Success response
  res.status(200).json({ message: "Password updated successfully" });
};

//==> Get users by department
exports.getUsersByDepartment = asyncErrHandler(async (req, res) => {
  const { department } = req.query;

  if (!department) {
    return res.status(400).json({ message: "Department query is required" });
  }

  const users = await User.findByDepartment(department);

  res.status(200).json({
    message: `Users from ${department} department`,
    users,
  });
});

//==> Get all users
exports.getAllUsers = asyncErrHandler(async (req, res) => {
  const users = await User.findAll();
  res.status(200).json({
    message: "All users fetched successfully",
    users,
  });
});

//==> Edit user details by empId
exports.editUser = asyncErrHandler(async (req, res) => {
  const { empId } = req.params;
  const updateData = req.body;

  // Prevent email or empId update (optional)
  delete updateData.email;
  delete updateData.empId;

  const result = await User.updateUserById(empId, updateData);

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json({ message: "User updated successfully" });
});

//==> Delete user by empId
exports.deleteUser = asyncErrHandler(async (req, res) => {
  const { empId } = req.params;

  const result = await User.deleteById(empId);

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json({ message: "User deleted successfully" });
});

//==> Get single user by empId
exports.getSingleUserByEmpId = asyncErrHandler(async (req, res) => {
  const { empId } = req.params;

  const user = await User.findById(empId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json({
    message: "User fetched successfully",
    user,
  });
});
