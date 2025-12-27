const db = require("../Connection/db");

class Notification {
  static async create({ createdBy, forDept, message, complaint_ref_id }) {
    const sql = `
      INSERT INTO notifications (createdBy, forDept, message, complaint_ref_id)
      VALUES (?, ?, ?, ?)
    `;
    return db
      .promise()
      .query(sql, [createdBy, forDept, message, complaint_ref_id]);
  }

  static async findAll(forDept) {
    let sql = `SELECT * FROM notifications`;
    const params = [];
    if (forDept) {
      sql += ` WHERE forDept = ?`;
      params.push(forDept);
    }
    sql += ` ORDER BY created_at DESC`;

    const [rows] = await db.promise().query(sql, params);
    return rows;
  }

  static async findById(id) {
    const sql = `SELECT * FROM notifications WHERE id = ?`;
    const [rows] = await db.promise().query(sql, [id]);
    return rows.length ? rows[0] : null;
  }
}

class NotificationRead {
  static async markAsRead({ notification_id, user_email }) {
    // Check if already read
    const checkSql = `
      SELECT * FROM notification_reads WHERE notification_id = ? AND user_email = ?
    `;
    const [rows] = await db
      .promise()
      .query(checkSql, [notification_id, user_email]);

    if (rows.length > 0) {
      // Update read status & timestamp
      const updateSql = `
        UPDATE notification_reads SET is_read = 1, read_at = NOW()
        WHERE notification_id = ? AND user_email = ?
      `;
      return db.promise().query(updateSql, [notification_id, user_email]);
    } else {
      // Insert new read record
      const insertSql = `
        INSERT INTO notification_reads (notification_id, user_email, is_read, read_at)
        VALUES (?, ?, 1, NOW())
      `;
      return db.promise().query(insertSql, [notification_id, user_email]);
    }
  }

  static async getReadByUser(user_email) {
    const sql = `
      SELECT * FROM notification_reads WHERE user_email = ? AND is_read = 1
    `;
    const [rows] = await db.promise().query(sql, [user_email]);
    return rows;
  }
}

module.exports = { Notification, NotificationRead };
