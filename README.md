# Google Sheets API Integration

This application authenticates with Google via OAuth, uploads a CSV to Drive (auto-converts to a Google Sheet), and exposes endpoints to fetch sheet data as JSON.

## 1) Prerequisites
- Node.js 18+
- A Google account

## 2) Google Cloud Setup (5–8 min)
1. Go to Google Cloud Console → **APIs & Services** → **Enable APIs & Services**.
   - Enable **Google Drive API** and **Google Sheets API**.
2. **OAuth consent screen**: External → fill app name, support email, add **test users** (your Gmail) → Save.
3. **Credentials** → **Create Credentials** → **OAuth client ID** → **Web application**.
   - Authorized redirect URI: `http://localhost:3000/oauth2callback`
   - (You can add more later if deploying.)
4. Copy the **Client ID** and **Client Secret** into `.env`(Create the .env file)

## 3) Install & Run
```bash
npm i
npm run dev           