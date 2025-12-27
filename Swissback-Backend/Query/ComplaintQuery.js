const db = require("../Connection/db");
const fs = require("fs");
const path = require("path");
class Complaint {
  //==> Create new complaint
  static async create(data) {
    const {
      empId,
      title,
      description,
      priority = "Low",
      from_department,
      to_department,
      assigned_to_user_id,
      created_by_user_id,
      sla_deadline,
      is_confidential = false,
    } = data;

    const insertSql = `
      INSERT INTO complaints (
        empId, title, description, priority, from_department, to_department,
        assigned_to_user_id, created_by_user_id, status, sla_deadline,
        is_confidential, created_at, updated_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Open', ?, ?, NOW(), NOW())
    `;

    const values = [
      empId,
      title,
      description,
      priority,
      from_department,
      to_department,
      assigned_to_user_id,
      created_by_user_id,
      sla_deadline,
      is_confidential,
    ];

    const [result] = await db.promise().query(insertSql, values);
    const insertedId = result.insertId;

    const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
    const refId = `SWB${datePart}${String(insertedId).padStart(4, "0")}`;

    const updateSql = `
      UPDATE complaints
      SET complaint_ref_id = ?
      WHERE id = ?
    `;
    await db.promise().query(updateSql, [refId, insertedId]);

    // Create folder for uploaded files
    const folderPath = path.join(__dirname, "..", "UploadedFiles", refId);
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }

    return { insertedId, complaint_ref_id: refId };
  }

  //==> Get complaint by ID
  static async findBycomplaintId(complaintId) {
    const sql = `SELECT 
  c.*, 
  u1.name AS assigned_to_user_name,
  u2.name AS created_by_user_name
FROM complaints c
LEFT JOIN users u1 ON c.assigned_to_user_id = u1.email
LEFT JOIN users u2 ON c.created_by_user_id = u2.email
WHERE c.complaint_ref_id = ?
`;
    const [rows] = await db.promise().query(sql, [complaintId]);
    return rows[0] || null;
  }

  //==> Get all complaints
  static async findAll() {
    const sql = `SELECT 
        c.*, 
        u1.name AS assigned_to_user_name,
        u2.name AS created_by_user_name
      FROM complaints c
      LEFT JOIN users u1 ON c.assigned_to_user_id = u1.email
      LEFT JOIN users u2 ON c.created_by_user_id = u2.email
      ORDER BY c.created_at DESC`;
    const [rows] = await db.promise().query(sql);
    return rows;
  }

  //==> Update status, action_details, resolved_at, closed_at, and in_progress_at
  static async updateStatusAndAction(
    complaint_ref_id,
    { status, action_details, resolved_at, closed_at, in_progress_at }
  ) {
    const sql = `
      UPDATE complaints
      SET status = ?, 
          action_details = ?, 
          resolved_at = ?, 
          closed_at = ?, 
          in_progress_at = ?, 
          updated_at = NOW()
      WHERE complaint_ref_id = ?
    `;
    return db
      .promise()
      .query(sql, [
        status,
        action_details,
        resolved_at,
        closed_at,
        in_progress_at,
        complaint_ref_id,
      ]);
  }

  //==> Delete a complaint
  static async deleteBycomplaintId(complaintId) {
    const sql = `DELETE FROM complaints WHERE complaint_ref_id = ?`;
    return db.promise().query(sql, [complaintId]);
  }

  //==> Get all complaints assigned TO this user (by email)
  static async getByAssignedToUser(email) {
    const sql = `
SELECT 
  c.*, 
  u1.name AS assigned_to_user_name,
  u2.name AS created_by_user_name
FROM complaints c
LEFT JOIN users u1 ON c.assigned_to_user_id = u1.email
LEFT JOIN users u2 ON c.created_by_user_id = u2.email
WHERE c.assigned_to_user_id = ?
ORDER BY c.created_at DESC

    `;
    const [rows] = await db.promise().query(sql, [email]);
    return rows;
  }

  //==> Get all complaints assigned BY this user (by email)
  static async getByCreatedByUser(email) {
    const sql = `
SELECT 
  c.*, 
  u1.name AS assigned_to_user_name,
  u2.name AS created_by_user_name
FROM complaints c
LEFT JOIN users u1 ON c.assigned_to_user_id = u1.email
LEFT JOIN users u2 ON c.created_by_user_id = u2.email
WHERE c.created_by_user_id = ?
ORDER BY c.created_at DESC

    `;
    const [rows] = await db.promise().query(sql, [email]);
    return rows;
  }

  // ==> Get assigned_to_user_id (email) by complaint_ref_id
  static async getAssignedToEmailByRefId(complaintRefId) {
    const sql = `SELECT assigned_to_user_id FROM complaints WHERE complaint_ref_id = ?`;
    const [rows] = await db.promise().query(sql, [complaintRefId]);
    return rows[0]?.assigned_to_user_id || null;
  }

  //==> Get complaints by status
  static async findByStatus(status) {
    const sql = `SELECT 
  c.*, 
  u1.name AS assigned_to_user_name,
  u2.name AS created_by_user_name
FROM complaints c
LEFT JOIN users u1 ON c.assigned_to_user_id = u1.email
LEFT JOIN users u2 ON c.created_by_user_id = u2.email
WHERE c.status = ?
ORDER BY c.created_at DESC
`;
    const [rows] = await db.promise().query(sql, [status]);
    return rows;
  }

  //==> Get complaints by priority
  static async findByPriority(priority) {
    const sql = `SELECT 
  c.*, 
  u1.name AS assigned_to_user_name,
  u2.name AS created_by_user_name
FROM complaints c
LEFT JOIN users u1 ON c.assigned_to_user_id = u1.email
LEFT JOIN users u2 ON c.created_by_user_id = u2.email
WHERE c.priority = ?
ORDER BY c.created_at DESC
`;
    const [rows] = await db.promise().query(sql, [priority]);
    return rows;
  }
}

module.exports = Complaint;
