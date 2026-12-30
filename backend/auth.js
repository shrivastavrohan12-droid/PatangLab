const crypto = require("crypto");

const TOKEN_TTL_MS = 1000 * 60 * 60 * 24;
const LEGACY_SALT = "zerodha-paper-trading";
const DEV_FALLBACK_SECRET = "local-development-secret-change-me";

const secret = () => {
  if (process.env.AUTH_SECRET) return process.env.AUTH_SECRET;
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "AUTH_SECRET environment variable must be set in production.",
    );
  }
  return DEV_FALLBACK_SECRET;
};

const base64url = (value) => Buffer.from(value).toString("base64url");

const scryptAsync = (password, salt) =>
  new Promise((resolve, reject) =>
    crypto.scrypt(password, salt, 64, (error, key) =>
      error ? reject(error) : resolve(key),
    ),
  );

const hashPassword = async (password) => {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = await scryptAsync(password, salt);
  return `${salt}:${derived.toString("hex")}`;
};

const verifyPassword = async (password, storedHash) => {
  if (typeof storedHash !== "string" || !storedHash) return false;
  const hasSaltPrefix = storedHash.includes(":");
  const [salt, expectedHex] = hasSaltPrefix
    ? storedHash.split(":")
    : [LEGACY_SALT, storedHash];
  if (!salt || !expectedHex) return false;
  const derived = await scryptAsync(password, salt);
  const expected = Buffer.from(expectedHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
};

const signToken = (payload) => {
  const body = base64url(
    JSON.stringify({ ...payload, exp: Date.now() + TOKEN_TTL_MS }),
  );
  const signature = crypto
    .createHmac("sha256", secret())
    .update(body)
    .digest("base64url");
  return `${body}.${signature}`;
};

const verifyToken = (token) => {
  const parts = String(token || "").split(".");
  if (parts.length !== 2) return null;
  const [body, signature] = parts;
  if (!body || !signature) return null;
  const expected = crypto
    .createHmac("sha256", secret())
    .update(body)
    .digest("base64url");
  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (
    sigBuf.length !== expBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expBuf)
  ) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString());
    return payload.exp > Date.now() ? payload : null;
  } catch {
    return null;
  }
};

const requireAuth = (req, res, next) => {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  const payload = verifyToken(token);
  if (!payload?.sub)
    return res.status(401).json({ error: "Authentication required." });
  req.userId = payload.sub;
  next();
};

module.exports = {
  hashPassword,
  verifyPassword,
  signToken,
  verifyToken,
  requireAuth,
};
