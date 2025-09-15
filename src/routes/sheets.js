const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/requireAuth");
const { sheets } = require("../google");
const { loadLastSpreadsheetId } = require("../store/lastStore");


router.get("/sheet/meta", requireAuth, async (req, res, next) => {
try {
const spreadsheetId = req.query.id || loadLastSpreadsheetId();
if (!spreadsheetId) {
return res.status(400).json({ ok: false, error: "Provide ?id=<spreadsheetId> or upload first." });
}
const s = sheets();
const meta = await s.spreadsheets.get({ spreadsheetId });
const out = (meta.data.sheets || []).map((sh) => ({
title: sh.properties?.title,
index: sh.properties?.index,
rows: sh.properties?.gridProperties?.rowCount,
cols: sh.properties?.gridProperties?.columnCount,
}));
res.json({ ok: true, spreadsheetId, sheets: out });
} catch (err) {
next(err);
}
});


router.get("/sheet", requireAuth, async (req, res, next) => {
try {
const spreadsheetId = req.query.id || loadLastSpreadsheetId();
let range = req.query.range || "Sheet1!A1:Z1000"; 

if (!spreadsheetId) {
return res.status(400).json({ ok: false, error: "Provide ?id=<spreadsheetId> or upload first." });
}


const s = sheets();


async function getWithRange(r) {
const { data } = await s.spreadsheets.values.get({ spreadsheetId, range: r });
return data;
}


let data;
try {
data = await getWithRange(range);
} catch (e) {
const msg = String(e?.message || "");
// If the tab isn't named Sheet1 (e.g., it has spaces), try first sheet automatically
if (msg.includes("Unable to parse range")) {
const meta = await s.spreadsheets.get({ spreadsheetId });
const firstTitle = meta.data.sheets?.[0]?.properties?.title || "Sheet1";
const fallback = req.query.range
? req.query.range.replace(/^([^!]+)!/, `${firstTitle}!`)
: `${firstTitle}!A1:Z1000`;
data = await getWithRange(fallback);
range = fallback; // report what we used
} else {
throw e;
}
}


console.log("[sheets] values:", data.values);
res.json({ ok: true, spreadsheetId, range, values: data.values || [] });
} catch (err) {
next(err);
}
});


module.exports = router;