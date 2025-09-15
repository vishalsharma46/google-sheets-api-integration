const { google } = require("googleapis");

const {
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_REDIRECT_URI,
} = process.env;

if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_REDIRECT_URI) {
  console.error("[config] Missing Google OAuth env vars");
}

const SCOPES = [
  "https://www.googleapis.com/auth/drive.file",
  "https://www.googleapis.com/auth/spreadsheets.readonly",
];

const oauth2Client = new google.auth.OAuth2(
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_REDIRECT_URI
);

function getAuthUrl() {
  return oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: SCOPES,
    prompt: "consent",
  });
}

async function setTokensFromCode(code) {
  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);
  return tokens;
}

function setTokens(tokens) {
  oauth2Client.setCredentials(tokens);
}

function isAuthed() {
  const creds = oauth2Client.credentials || {};
  return Boolean(creds.access_token || creds.refresh_token);
}

function drive() {
  return google.drive({ version: "v3", auth: oauth2Client });
}

function sheets() {
  return google.sheets({ version: "v4", auth: oauth2Client });
}

module.exports = { oauth2Client, getAuthUrl, setTokensFromCode, setTokens, isAuthed, drive, sheets };