const crypto = require("crypto");
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24;
const secret = () => process.env.AUTH_SECRET || "local-development-secret-change-me";
const base64url = (value) => Buffer.from(value).toString("base64url");

const hashPassword = (password) => new Promise((resolve, reject) => crypto.scrypt(password, "zerodha-paper-trading", 64, (error, key) => error ? reject(error) : resolve(key.toString("hex"))));
const verifyPassword = async (password, hash) => crypto.timingSafeEqual(Buffer.from(await hashPassword(password), "hex"), Buffer.from(hash, "hex"));
const signToken = (payload) => { const body = base64url(JSON.stringify({ ...payload, exp: Date.now() + TOKEN_TTL_MS })); const signature = crypto.createHmac("sha256", secret()).update(body).digest("base64url"); return `${body}.${signature}`; };
const verifyToken = (token) => { const [body, signature] = String(token || "").split("."); const expected = crypto.createHmac("sha256", secret()).update(body || "").digest("base64url"); if (!body || !signature || !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null; try { const payload = JSON.parse(Buffer.from(body, "base64url").toString()); return payload.exp > Date.now() ? payload : null; } catch { return null; } };
const requireAuth = (req, res, next) => { const token = req.headers.authorization?.replace(/^Bearer\s+/i, ""); const payload = verifyToken(token); if (!payload?.sub) return res.status(401).json({ error: "Authentication required." }); req.userId = payload.sub; next(); };

module.exports = { hashPassword, verifyPassword, signToken, requireAuth };
