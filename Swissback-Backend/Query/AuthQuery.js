const db = require("../Connection/db");
const bcrypt = require("bcrypt");

class User {
  //==> Create new user with hashed password
  static async create({
    empId,
    name,
    email,
    department,
    role,
    password,
    designation,
  }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = `
      INSERT INTO users (empId, name, email, department, role,designation, password, is_active, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    `;
    const values = [
      empId,
      name,
      email,
      department,
      role,
      designation,
      hashedPassword,
      true,
    ];
    return db.promise().query(sql, values);
  }

  //==> Find user by email
  static async findByEmail(email) {
    const sql = `SELECT * FROM users WHERE email = ? LIMIT 1`;
    const [rows] = await db.promise().query(sql, [email]);
    return rows[0] || null;
  }

  //==> Find user by empId
  static async findById(empId) {
    const sql = `SELECT * FROM users WHERE empId = ? LIMIT 1`;
    const [rows] = await db.promise().query(sql, [empId]);
    return rows[0] || null;
  }

  //==> Update user's password by empId
  static async updatePasswordByEmail(email, hashedPassword) {
    const sql = `UPDATE users SET password = ?, updated_at = NOW() WHERE email = ?`;
    const [result] = await db.promise().query(sql, [hashedPassword, email]);
    return result;
  }

  //==> Find users by department
  static async findByDepartment(department) {
    const sql = `SELECT * FROM users WHERE department = ?`;
    const [rows] = await db.promise().query(sql, [department]);
    return rows;
  }

  //==> Get all users
  static async findAll() {
    const sql = `SELECT * FROM users ORDER BY created_at DESC`;
    const [rows] = await db.promise().query(sql);
    return rows;
  }

  //==> Update user by empId
  static async updateUserById(empId, updateData) {
    const fields = Object.keys(updateData)
      .map((key) => `${key} = ?`)
      .join(", ");
    const values = Object.values(updateData);

    const sql = `UPDATE users SET ${fields}, updated_at = NOW() WHERE empId = ?`;
    return db.promise().query(sql, [...values, empId]);
  }

  //==> Delete user by empId
  static async deleteById(empId) {
    const sql = `DELETE FROM users WHERE empId = ?`;
    const [result] = await db.promise().query(sql, [empId]);
    return result;
  }
  //==> Find user by empId
  static async findById(empId) {
    const sql = `SELECT * FROM users WHERE empId = ? LIMIT 1`;
    const [rows] = await db.promise().query(sql, [empId]);
    return rows[0] || null;
  }
}

module.exports = User;
