const db = require("../Connection/db");

class Comment {
  static async create({ commentedBy, complaint_id, mention, comment_text }) {
    const sql = `
      INSERT INTO comments (commentedBy, complaint_id, mention, comment_text)
      VALUES (?, ?, ?,?)
    `;
    return db
      .promise()
      .query(sql, [commentedBy, complaint_id, mention, comment_text]);
  }

  static async findAll() {
    const sql = `SELECT * FROM comments ORDER BY created_at DESC`;
    const [rows] = await db.promise().query(sql);
    return rows;
  }

  static async findByComplaintId(complaint_id) {
    const sql = `
      SELECT * FROM comments WHERE complaint_id = ? ORDER BY created_at DESC
    `;
    const [rows] = await db.promise().query(sql, [complaint_id]);
    return rows;
  }

  static async findByCommentedBy(commentedBy) {
    const sql = `
      SELECT * FROM comments WHERE commentedBy = ? ORDER BY created_at DESC
    `;
    const [rows] = await db.promise().query(sql, [commentedBy]);
    return rows;
  }

  static async findById(comment_id) {
    const sql = `SELECT * FROM comments WHERE id = ?`;
    const [rows] = await db.promise().query(sql, [comment_id]);
    return rows[0]; // Return single comment
  }

  static async updateTextById(comment_id, comment_text) {
    const sql = `
    UPDATE comments SET comment_text = ?, updated_at = NOW() WHERE id = ?
  `;
    return db.promise().query(sql, [comment_text, comment_id]);
  }
}

module.exports = Comment;
