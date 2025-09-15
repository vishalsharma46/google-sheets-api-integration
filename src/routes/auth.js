const express = require("express");
const router = express.Router();
const { getAuthUrl, setTokensFromCode } = require("../google");
const { saveTokens } = require("../store/tokenStore");

router.get("/auth/url", (req, res) => {
  const url = getAuthUrl();
  res.json({ ok: true, url });
});

router.get("/auth/google", (req, res) => {
  res.redirect(getAuthUrl());
});

router.get("/oauth2callback", async (req, res, next) => {
  try {
    const { code, error } = req.query;
    if (error) return res.status(400).send(`OAuth error: ${error}`);
    if (!code) return res.status(400).send("Missing ?code param");

    const tokens = await setTokensFromCode(code);
    saveTokens(tokens);

    res.redirect("/status");
  } catch (err) {
    next(err);
  }
});

module.exports = router;