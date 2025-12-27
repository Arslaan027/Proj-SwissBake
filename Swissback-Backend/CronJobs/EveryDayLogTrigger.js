//==> logScheduler.js

const cron = require("node-cron");
const Log = require("../Query/LogQuery");

/**
 * @param {import('express').Application} app - Express app instance to access io
 */
function EveryDayLogTrigger(app) {
  //==> Accessing Socket.IO instance from Express app
  const io = app.get("io");

  //==> Schedule a cron job to run every day at 5PM
  cron.schedule("0 17 * * *", async () => {
    console.log("🔔 Daily 5PM Log Export Triggered");

    try {
      //==> Define departments to export logs for (updated enum list)
      const departments = [
        "Sales",
        "Marketing",
        "IT",
        "R&D",
        "Logistic",
        "Warehouse",
        "Accounts",
        "HR",
      ];

      for (const dept of departments) {
        //==> Fetch logs department-wise
        const logs = await Log.findByDepartment(dept);

        //==> Emit logs to clients via Socket.IO
        io.emit("dailyLogExport", {
          department: dept,
          message: `Log export for ${dept} department at 5PM`,
          logs,
        });

        console.log(`✅ Logs emitted for ${dept}`);
      }
    } catch (err) {
      //==> Error handling
      console.error("❌ Error exporting logs at 5PM:", err.message);
    }
  });
}

//==> Export the scheduler function
module.exports = EveryDayLogTrigger;
