# HackHub 🚀

Clean recreation of browser-based coding challenge platform.

## Quick Start (Offline)

```bat
cd HackHub\\public
# Open index.html in browser
start index.html
```

## Full Setup (with AI Backend)

1. Backend:
```bat
cd HackHub\\server
npm install
# Set .env OPENAI_API_KEY=your_key (optional)
npm start
```

2. Frontend dev server (optional):
```bat
cd HackHub
start start.bat  # Runs live server + backend
```

## Features
- Coding challenges + JS editor/runner
- Local auth/leaderboard
- Mock/offline AI chat + real OpenAI RAG
- Tutorials, subjects (physics etc.)
- Responsive, dark mode

**Fully functional offline. Backend enhances AI chat.**

