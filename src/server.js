require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const { setTokens } = require("./google");
const { loadTokens } = require("./store/tokenStore");

const app = express();
app.use(express.json());
app.use(morgan("dev"));

const existing = loadTokens();
if (existing) {
  setTokens(existing);
  console.log("[auth] Loaded tokens from token.json");
}
app.use(require("./routes/auth"));
app.use(require("./routes/status"));
app.use(require("./routes/drive"));
app.use(require("./routes/sheets"));

app.get("/", (_req, res) => res.send("OK"));

app.use((err, _req, res, _next) => {
  console.error("[error]", err);
  const msg = err?.response?.data || err.message || "Unknown error";
  res.status(500).json({ ok: false, error: msg });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
  console.log(`Start OAuth at: http://localhost:${PORT}/auth/google`);
});