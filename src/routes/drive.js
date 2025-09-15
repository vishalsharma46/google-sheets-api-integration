const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();
const requireAuth = require("../middleware/requireAuth");
const { drive } = require("../google");
const { saveLastSpreadsheetId } = require("../store/lastStore");

router.post("/upload", requireAuth, async (req, res, next) => {
  try {
    const filePath = path.join(__dirname, "..", "..", "data", "dummy.csv");
    if (!fs.existsSync(filePath)) {
      return res.status(500).json({ ok: false, error: "Missing data/dummy.csv" });
    }

    const fileMetadata = {
      name: `Dummy Upload ${new Date().toISOString()}`,
      mimeType: "application/vnd.google-apps.spreadsheet",
    };

    const media = {
      mimeType: "text/csv",
      body: fs.createReadStream(filePath),
    };

    const d = drive();
    const result = await d.files.create({
      requestBody: fileMetadata,
      media,
      fields: "id,name",
    });

    const spreadsheetId = result.data.id;
    saveLastSpreadsheetId(spreadsheetId);

    res.json({ ok: true, spreadsheetId, name: result.data.name });
  } catch (err) {
    next(err);
  }
});

module.exports = router;