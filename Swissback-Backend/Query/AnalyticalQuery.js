const db = require("../Connection/db");

class AnalyticalQuery {
  //==> Generic count grouped by a column
  static async countGroupedByField(field) {
    const sql = `SELECT \`${field}\` as value, COUNT(*) as count FROM complaints GROUP BY \`${field}\``;
    const [rows] = await db.promise().query(sql);
    return rows;
  }

  //==> New method: count grouped by field filtered by created_at date range
  static async countGroupedByFieldBetweenDates(field, fromDate, toDate) {
    const sql = `
      SELECT \`${field}\` as value, COUNT(*) as count
      FROM complaints
      WHERE created_at >= ? AND created_at < DATE_ADD(?, INTERVAL 1 DAY)
      GROUP BY \`${field}\`
    `;
    const [rows] = await db.promise().query(sql, [fromDate, toDate]);
    return rows;
  }
}

module.exports = AnalyticalQuery;
