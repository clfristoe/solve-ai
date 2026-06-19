# 🧭 TapGuide — POC

> Confused by an app or website? TapGuide gives you plain-English, step-by-step help instantly.

---

## Setup in Replit

### 1. Add your Claude API Key
In Replit, go to **Secrets** (the 🔒 lock icon in the sidebar) and add:

| Key | Value |
|-----|-------|
| `EXPO_PUBLIC_CLAUDE_API_KEY` | Your key from [console.anthropic.com](https://console.anthropic.com) |

### 2. Install dependencies
Open the Replit Shell and run:
```bash
npm install
```

### 3. Start the app
```bash
npx expo start
```

This will show a QR code. Scan it with the **Expo Go** app on your phone to run TapGuide.

---

## Project Structure

```
tapguide/
├── App.js                        # Navigation setup (tabs + stack)
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js         # Main screen: ask question or upload screenshot
│   │   ├── ResultScreen.js       # Shows AI answer with share/delete options
│   │   └── SavedScreen.js        # Library of past guides
│   ├── services/
│   │   ├── claudeService.js      # Claude API calls (vision + text)
│   │   └── storageService.js     # AsyncStorage for saved guides
│   └── utils/
│       └── theme.js              # Colors, fonts, spacing
```

## Core User Flow

```
Home → (screenshot OR type question) → Claude API → Result → Saved
```

## MVP Features
- ✅ Upload screenshot for AI analysis
- ✅ Take a photo of any screen
- ✅ Ask plain-English questions
- ✅ Get simple, numbered step-by-step guides
- ✅ Auto-save guides locally (no login needed)
- ✅ Share guides via text/email
- ✅ Delete saved guides

## ⚠️ POC Note
The Claude API key is stored client-side for POC purposes. Before any public release, move the API call to a backend proxy (e.g. an Express server or Supabase Edge Function).
