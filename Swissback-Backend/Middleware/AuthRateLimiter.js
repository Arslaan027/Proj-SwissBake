const rateLimit = require("express-rate-limit");

//==> Rate limiter middleware for auth routes (e.g., login/register)
exports.authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, //==> 15 minutes window
  max: 6, //==> Limit each IP to 6 requests per windowMs
  message: { message: "Too many attempts, try again in 15 minutes" }, //==> Response when limit exceeded
  standardHeaders: true, //==> Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, //==> Disable `X-RateLimit-*` headers (deprecated)
});
