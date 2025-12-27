const failedLoginAttempts = new Map();
const MAX_ATTEMPTS = 5;
const BLOCK_TIME = 15 * 60 * 1000; // 15 minutes

//==> Middleware to limit failed login attempts per identifier (IP or email)
function failedLoginLimiter(req, res, next) {
  const identifier = req.ip; //==> Use IP or use req.body.email for per-email blocking

  //==> Get existing record or initialize new
  const record = failedLoginAttempts.get(identifier) || {
    count: 0,
    blockExpires: null,
  };

  //==> Check if user is currently blocked
  if (record.blockExpires && record.blockExpires > Date.now()) {
    return res
      .status(429)
      .json({ message: "Too many failed login attempts. Try again later." });
  }

  //==> Attach record and identifier to request for later use
  req.failedLoginRecord = record;
  req.identifier = identifier;
  next();
}

//==> Call this to record a failed login attempt for an identifier
function recordFailedAttempt(identifier) {
  let record = failedLoginAttempts.get(identifier) || {
    count: 0,
    blockExpires: null,
  };

  record.count++;

  //==> Block if max attempts reached
  if (record.count >= MAX_ATTEMPTS) {
    record.blockExpires = Date.now() + BLOCK_TIME; //==> Set block expiry timestamp
    record.count = 0; //==> Reset count after blocking
  }

  failedLoginAttempts.set(identifier, record);
}

//==> Call this on successful login to reset failed attempts for identifier
function resetFailedAttempts(identifier) {
  failedLoginAttempts.delete(identifier);
}

module.exports = {
  failedLoginLimiter,
  recordFailedAttempt,
  resetFailedAttempts,
};
