//==> Required Module Imports
const express = require("express");
const app = express();
app.use(express.json());
require("dotenv").config();
// const cors = require("cors");
const { default: chalk } = require("chalk");
const http = require("http");
const socketIO = require("socket.io");

//==> HTTP Server and Socket.IO Setup
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: "*", //==> Allow all origins (adjust for production)
    methods: ["POST", "GET", "PUT", "PATCH", "DELETE"],
  },
});

//==> Make Socket.IO Instance Available Across App
app.set("io", io);

//==> Import and Run Cron Job for Daily Log Export
const EveryDayLogTrigger = require("./CronJobs/EveryDayLogTrigger");
EveryDayLogTrigger(app); //==> Passing app to access io in cron

//==> Router Imports
const authRouter = require("./Routers/AuthRouter");
const complaintRouter = require("./Routers/ComplaintRoutes");
const logRouter = require("./Routers/LogRoutes");
const commentsRouter = require("./Routers/CommentsRouter");
const notificationRouter = require("./Routers/NotificationRoutes");
const analyticalRouter = require("./Routers/AnalyticalRouter");
const { globalErrorHandler } = require("./ErrorHandler/errorController");

const cors = require("cors");
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

//==> Socket.IO Connection Handling
io.on("connection", (socket) => {
  console.log(`Client Joined: ${socket.id}`);

  //==> Join Room by Employee ID
  socket.on("join", (empId) => {
    socket.join(empId);
    console.log(`Employee ${empId} joined their room.`);
  });

  //==> Handle Client Disconnection
  socket.on("disconnect", () => {
    console.log(`Client Disconnected: ${socket.id}`);
  });
});

//==> Route Middlewares
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/complaint", complaintRouter);
app.use("/api/v1/logger", logRouter);
app.use("/api/v1/comments", commentsRouter);
app.use("/api/v1/notification", notificationRouter);
app.use("/api/v1/analytics", analyticalRouter);

//==> Global Error Handling Middleware
app.use(globalErrorHandler);

//==> Start Server
const PORT = process.env.PORT;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}/`);
});

//==> Handle Uncaught Exceptions (e.g., Syntax or Reference Errors)
process.on("uncaughtException", (err) => {
  console.log(
    chalk.red(`${err.name}: ${err.message}, We are Shutting down the Server`)
  );
  server.close(() => {
    process.exit(1); //==> Exit with failure
  });
});

//==> Handle Unhandled Promise Rejections (e.g., async DB errors)
process.on("unhandledRejection", (err) => {
  console.log(
    chalk.red(`${err.name}: ${err.message}, We are Shutting down the Server`)
  );
  server.close(() => {
    process.exit(1); //==> Exit with failure
  });
});
