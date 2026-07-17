# 🤼 अखाडा मॅनेजमेंट ॲप

A complete, production-ready Progressive Web App for managing a traditional Indian wrestling academy.

## Quick Start (3 Steps)

Prerequisites: Node.js 18+ installed

```bash
cd C:\Users\Admin\.gemini\antigravity-ide\scratch\akhada-app
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Project Structure

```
akhada-app/
├── public/icons/            # PWA icons (192 & 512 PNG)
├── src/
│   ├── db/database.js       # Dexie.js IndexedDB schema
│   ├── hooks/               # useAkhada, useWrestlers, useAttendance
│   ├── utils/helpers.js     # Date, image, Marathi utilities
│   ├── screens/             # LockScreen, SetupScreen, Dashboard, WrestlerList,
│   │                        # WrestlerForm, AttendanceScreen, ReportScreen
│   ├── components/          # Layout, ReportCard, Toast, InstallPrompt
│   ├── styles/index.css     # Tailwind + Cosmic Slate theme
│   └── App.jsx              # Root auth-gate router
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## Production Build

```bash
npm run build
npm run preview
```

Upload the dist/ folder to Netlify, Vercel, or GitHub Pages.
PWA install requires HTTPS.
