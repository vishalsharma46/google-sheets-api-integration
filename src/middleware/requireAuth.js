const { isAuthed } = require("../google");

module.exports = function requireAuth(req, res, next) {
  if (!isAuthed()) {
    return res.status(401).json({
      ok: false,
      error: "Not authenticated with Google",
      howTo: "Open /auth/google to connect your Google account."
    });
  }
  next();
};