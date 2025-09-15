const fs = require("fs");
const path = require("path");
const TOKEN_PATH = path.join(__dirname, "..", "..", "token.json");

function saveTokens(tokens) {
  fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens, null, 2));
}

function loadTokens() {
  if (fs.existsSync(TOKEN_PATH)) {
    try {
      return JSON.parse(fs.readFileSync(TOKEN_PATH, "utf8"));
    } catch (_) { return null; }
  }
  return null;
}

module.exports = { saveTokens, loadTokens };