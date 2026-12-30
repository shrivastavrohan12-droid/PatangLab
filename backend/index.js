require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { HoldingsModel } = require("./model/HoldingsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UserModel } = require("./model/UserModel");
const { AccountModel } = require("./model/AccountModel");
const { LedgerModel } = require("./model/LedgerModel");
const {
  hashPassword,
  verifyPassword,
  signToken,
  requireAuth,
} = require("./auth");

const PORT = Number(process.env.PORT || 3003);
const uri = process.env.MONGODB_URI || process.env.MONGO_URL;
const origins = (
  process.env.CLIENT_ORIGINS || "http://localhost:3000,http://localhost:3001"
)
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);

if (process.env.NODE_ENV === "production" && !process.env.AUTH_SECRET) {
  console.error("FATAL: AUTH_SECRET must be configured in production.");
  process.exit(1);
}

const MARKET = {
  INFY: { name: "Infosys", price: 1555.45, change: -1.6 },
  TCS: { name: "Tata Consultancy Services", price: 3194.8, change: -0.25 },
  RELIANCE: { name: "Reliance Industries", price: 2112.4, change: 1.44 },
  ITC: { name: "ITC", price: 207.9, change: 0.8 },
  HDFCBANK: { name: "HDFC Bank", price: 1522.35, change: 0.11 },
  SBIN: { name: "State Bank of India", price: 430.2, change: -0.34 },
  WIPRO: { name: "Wipro", price: 577.75, change: 0.32 },
  "M&M": { name: "Mahindra & Mahindra", price: 779.8, change: -0.01 },
  KPITTECH: { name: "KPIT Technologies", price: 266.45, change: 3.54 },
  BHARTIARTL: { name: "Bharti Airtel", price: 541.15, change: 2.99 },
};

const app = express();
app.use(cors({ origin: origins }));
app.use(express.json());

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const roundMoney = (value) => Number(Number(value).toFixed(2));
const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});
const quote = (symbol) => MARKET[String(symbol).trim().toUpperCase()];

const serializedHolding = (holding) => {
  const market = quote(holding.name) || {
    price: holding.price,
    change: Number(String(holding.day || "0").replace("%", "")) || 0,
  };
  const price = market.price;
  const pnl = (price - holding.avg) * holding.qty;
  const netPct = holding.avg ? ((price - holding.avg) / holding.avg) * 100 : 0;
  return {
    ...holding.toObject(),
    price,
    net: `${netPct.toFixed(2)}%`,
    day: `${market.change.toFixed(2)}%`,
    isLoss: market.change < 0,
    pnl: roundMoney(pnl),
  };
};

const portfolio = async (userId) => {
  const [account, documents, orders] = await Promise.all([
    AccountModel.findOne({ userId }),
    HoldingsModel.find({ userId, qty: { $gt: 0 } }),
    OrdersModel.find({ userId }).sort({ createdAt: -1 }).limit(6),
  ]);
  const holdings = documents.map(serializedHolding);
  const invested = roundMoney(
    holdings.reduce((total, item) => total + item.avg * item.qty, 0),
  );
  const currentValue = roundMoney(
    holdings.reduce((total, item) => total + item.price * item.qty, 0),
  );
  return {
    account,
    holdings,
    orders,
    invested,
    currentValue,
    unrealizedPnl: roundMoney(currentValue - invested),
  };
};

app.get("/", (req, res) =>
  res.json({ service: "zerodha-backend", status: "ok", simulated: true }),
);

app.get("/health", (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({
    ok: connected,
    db: connected ? "connected" : "disconnected",
  });
});

app.post(
  "/auth/signup",
  asyncHandler(async (req, res) => {
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    const email =
      typeof req.body?.email === "string"
        ? req.body.email.toLowerCase().trim()
        : "";
    const password = req.body?.password;

    if (
      name.length < 2 ||
      name.length > 80 ||
      !/^\S+@\S+\.\S+$/.test(email) ||
      typeof password !== "string" ||
      password.length < 8
    ) {
      return res.status(400).json({
        error:
          "Enter a name (2–80 characters), valid email, and password of at least 8 characters.",
      });
    }

    const session = await mongoose.startSession();
    try {
      let user;
      await session.withTransaction(async () => {
        if (await UserModel.exists({ email }).session(session)) {
          throw new Error("EMAIL_EXISTS");
        }
        [user] = await UserModel.create(
          [{ name, email, passwordHash: await hashPassword(password) }],
          { session },
        );
        const [account] = await AccountModel.create(
          [
            {
              userId: user._id,
              startingBalance: 100000,
              availableBalance: 100000,
            },
          ],
          { session },
        );
        await LedgerModel.create(
          [
            {
              userId: user._id,
              type: "OPENING_BALANCE",
              amount: 100000,
              balanceAfter: account.availableBalance,
            },
          ],
          { session },
        );
      });
      res.status(201).json({
        token: signToken({ sub: user._id.toString() }),
        user: publicUser(user),
      });
    } catch (error) {
      const isConflict =
        error.message === "EMAIL_EXISTS" || error.code === 11000;
      res.status(isConflict ? 409 : 500).json({
        error: isConflict
          ? "An account with this email already exists."
          : "Could not create account.",
      });
    } finally {
      await session.endSession();
    }
  }),
);

app.post(
  "/auth/login",
  asyncHandler(async (req, res) => {
    const email = String(req.body?.email || "")
      .toLowerCase()
      .trim();
    const password = String(req.body?.password || "");
    if (!email || !password) {
      return res.status(400).json({ error: "Enter both email and password." });
    }
    const user = await UserModel.findOne({ email });
    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return res.status(401).json({ error: "Invalid email or password." });
    }
    res.json({
      token: signToken({ sub: user._id.toString() }),
      user: publicUser(user),
    });
  }),
);

app.get(
  "/auth/me",
  requireAuth,
  asyncHandler(async (req, res) => {
    const user = await UserModel.findById(req.userId);
    if (!user) return res.status(401).json({ error: "Session expired." });
    res.json({ user: publicUser(user) });
  }),
);

app.get("/market/watch", requireAuth, (req, res) =>
  res.json({
    simulated: true,
    quotes: Object.entries(MARKET).map(([symbol, value]) => ({
      symbol,
      ...value,
    })),
  }),
);

app.get("/market/search", requireAuth, (req, res) => {
  const query = String(req.query.q || "").toLowerCase();
  res.json(
    Object.entries(MARKET)
      .filter(
        ([symbol, value]) =>
          symbol.toLowerCase().includes(query) ||
          value.name.toLowerCase().includes(query),
      )
      .map(([symbol, value]) => ({ symbol, ...value })),
  );
});

app.get(
  "/dashboard",
  requireAuth,
  asyncHandler(async (req, res) => {
    res.json(await portfolio(req.userId));
  }),
);

app.get(
  "/allHoldings",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = await portfolio(req.userId);
    res.json(data.holdings);
  }),
);

app.get(
  "/allOrders",
  requireAuth,
  asyncHandler(async (req, res) => {
    const filter = { userId: req.userId };
    if (["BUY", "SELL"].includes(req.query.mode)) filter.mode = req.query.mode;
    if (req.query.search) {
      const escaped = String(req.query.search).replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&",
      );
      filter.name = new RegExp(`^${escaped}`, "i");
    }
    res.json(await OrdersModel.find(filter).sort({ createdAt: -1 }));
  }),
);

app.get(
  "/funds",
  requireAuth,
  asyncHandler(async (req, res) => {
    const [data, ledger] = await Promise.all([
      portfolio(req.userId),
      LedgerModel.find({ userId: req.userId }).sort({ createdAt: -1 }),
    ]);
    res.json({
      account: data.account,
      invested: data.invested,
      currentValue: data.currentValue,
      pnl: data.unrealizedPnl,
      ledger,
    });
  }),
);

app.get(
  "/allPositions",
  requireAuth,
  asyncHandler(async (req, res) => {
    const orders = await OrdersModel.find({
      userId: req.userId,
      status: "EXECUTED",
    });
    const grouped = Object.values(
      orders.reduce((map, order) => {
        const item = map[order.name] || {
          name: order.name,
          buyQty: 0,
          sellQty: 0,
          buyValue: 0,
          sellValue: 0,
        };
        if (order.mode === "BUY") {
          item.buyQty += order.qty;
          item.buyValue += order.total;
        } else {
          item.sellQty += order.qty;
          item.sellValue += order.total;
        }
        map[order.name] = item;
        return map;
      }, {}),
    ).map((item) => {
      const current = quote(item.name)?.price || 0;
      const netQty = item.buyQty - item.sellQty;
      const average = item.buyQty ? item.buyValue / item.buyQty : 0;
      return {
        ...item,
        netQty,
        avg: roundMoney(average),
        price: current,
        realizedPnl: roundMoney(item.sellValue - average * item.sellQty),
        unrealizedPnl: roundMoney((current - average) * netQty),
      };
    });
    res.json(grouped);
  }),
);

app.post(
  "/orders",
  requireAuth,
  asyncHandler(async (req, res) => {
    const symbol = String(req.body?.symbol || "")
      .trim()
      .toUpperCase();
    const quantity = Number(req.body?.quantity);
    const mode = req.body?.mode;
    const market = quote(symbol);

    if (
      !market ||
      !Number.isFinite(quantity) ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      !["BUY", "SELL"].includes(mode)
    ) {
      return res.status(400).json({
        error:
          "Choose an available stock, a whole-share quantity, and BUY or SELL.",
      });
    }

    const session = await mongoose.startSession();
    try {
      let order;
      await session.withTransaction(async () => {
        const account = await AccountModel.findOne({
          userId: req.userId,
        }).session(session);
        if (!account) throw new Error("ACCOUNT_NOT_FOUND");
        const total = roundMoney(market.price * quantity);
        let holding = await HoldingsModel.findOne({
          userId: req.userId,
          name: symbol,
        }).session(session);

        if (mode === "BUY") {
          if (account.availableBalance < total)
            throw new Error("INSUFFICIENT_FUNDS");
          if (holding) {
            holding.avg = Number(
              (
                (holding.avg * holding.qty + total) /
                (holding.qty + quantity)
              ).toFixed(4),
            );
            holding.qty += quantity;
            holding.price = market.price;
            await holding.save({ session });
          } else {
            [holding] = await HoldingsModel.create(
              [
                {
                  userId: req.userId,
                  name: symbol,
                  qty: quantity,
                  avg: market.price,
                  price: market.price,
                  net: "0.00%",
                  day: `${market.change.toFixed(2)}%`,
                  isLoss: market.change < 0,
                },
              ],
              { session },
            );
          }
          account.availableBalance = roundMoney(
            account.availableBalance - total,
          );
        } else {
          if (!holding || holding.qty < quantity)
            throw new Error("INSUFFICIENT_SHARES");
          holding.qty -= quantity;
          holding.price = market.price;
          await holding.save({ session });
          account.availableBalance = roundMoney(
            account.availableBalance + total,
          );
        }

        [order] = await OrdersModel.create(
          [
            {
              userId: req.userId,
              name: symbol,
              qty: quantity,
              price: market.price,
              total,
              mode,
              status: "EXECUTED",
            },
          ],
          { session },
        );
        await account.save({ session });
        await LedgerModel.create(
          [
            {
              userId: req.userId,
              type: mode,
              amount: mode === "BUY" ? -total : total,
              balanceAfter: account.availableBalance,
              symbol,
              orderId: order._id,
            },
          ],
          { session },
        );
      });
      res.status(201).json(order);
    } catch (error) {
      const messages = {
        INSUFFICIENT_FUNDS: "Insufficient virtual balance.",
        INSUFFICIENT_SHARES: "You cannot sell more shares than you own.",
        ACCOUNT_NOT_FOUND: "Trading account not found.",
      };
      res.status(400).json({
        error: messages[error.message] || "Could not execute order.",
      });
    } finally {
      await session.endSession();
    }
  }),
);

app.use((error, req, res, next) => {
  console.error("Unhandled API error:", error.message);
  res.status(500).json({ error: "Unexpected server error." });
});

const startServer = (port, allowFallback = true) => {
  const server = app.listen(port, async () => {
    console.log(`Zerodha Backend running on port ${port}`);
    try {
      if (!uri) throw new Error("MONGODB_URI or MONGO_URL is not configured");
      await mongoose.connect(uri);
      console.log("Connected to MongoDB successfully!");
    } catch (error) {
      console.error("Failed to connect to MongoDB:", error.message);
    }
  });
  server.once("error", (error) => {
    if (error.code === "EADDRINUSE" && allowFallback && port !== 3003) {
      console.warn(
        `Port ${port} is already in use. Starting the local backend on port 3003 instead.`,
      );
      startServer(3003, false);
      return;
    }
    console.error("Could not start backend:", error.message);
    process.exit(1);
  });
};

startServer(PORT);
