const db = require("../Connection/db");

class Log {
  static async create(data) {
    const {
      complaintId,
      generatedBy,
      actionType,
      logMsg,
      department,
      CreateByUserName,
    } = data;

    const sql = `
      INSERT INTO logs (complaintId, generatedBy, actionType, logMsg, department, CreateByUserName)
      VALUES (?, ?, ?, ?, ? ,?)
    `;

    return db
      .promise()
      .query(sql, [
        complaintId,
        generatedBy,
        actionType,
        logMsg,
        department,
        CreateByUserName,
      ]);
  }

  static async findAll() {
    const sql = `SELECT * FROM logs ORDER BY createdAt DESC`;
    const [rows] = await db.promise().query(sql);
    return rows;
  }

  static async findByDepartment(department) {
    const sql = `SELECT * FROM logs WHERE department = ? ORDER BY createdAt DESC`;
    const [rows] = await db.promise().query(sql, [department]);
    return rows;
  }

  static async findByGeneratedBy(generatedBy) {
    const sql = `SELECT * FROM logs WHERE generatedBy = ? ORDER BY createdAt DESC`;
    const [rows] = await db.promise().query(sql, [generatedBy]);
    return rows;
  }

  static async findByComplaintId(complaintId) {
    const sql = `SELECT * FROM logs WHERE complaintId = ? ORDER BY createdAt DESC`;
    const [rows] = await db.promise().query(sql, [complaintId]);
    return rows;
  }
}

module.exports = Log;
