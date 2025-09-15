const fs = require("fs");
const path = require("path");
const LAST_PATH = path.join(__dirname, "..", "..", "last.json");

function saveLastSpreadsheetId(id) {
  fs.writeFileSync(LAST_PATH, JSON.stringify({ spreadsheetId: id }, null, 2));
}

function loadLastSpreadsheetId() {
  if (fs.existsSync(LAST_PATH)) {
    try {
      return JSON.parse(fs.readFileSync(LAST_PATH, "utf8")).spreadsheetId || null;
    } catch (_) { return null; }
  }
  return null;
}

module.exports = { saveLastSpreadsheetId, loadLastSpreadsheetId };