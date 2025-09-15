const express = require("express");
const router = express.Router();
const { isAuthed } = require("../google");
const { loadLastSpreadsheetId } = require("../store/lastStore");

router.get("/status", (req, res) => {
  res.json({
    ok: true,
    authed: isAuthed(),
    lastSpreadsheetId: loadLastSpreadsheetId(),
  });
});

module.exports = router;