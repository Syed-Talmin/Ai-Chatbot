# Chatbot Project (Backend/Frontend)

A small chatbot project with separate `Backend` and `Frontend` folders.

## What this repo contains

- `Backend/` - Node.js backend (Express) and AI service.
  - `index.js` - server entry
  - `src/app.js` - app wiring
  - `src/service/ai-service.js` - AI helper/service
- `Frontend/` - Vite + React frontend
  - `src/` - React components (MessageInput, MessageDisplay, Navbar)
  - `public/` - static assets

## Prerequisites

- Node.js 14+ installed
- npm (comes with Node)

## Quick start

Open two terminals (one for backend, one for frontend).

Backend (from project root):

```powershell
cd Backend
npm install
npm start
```

Frontend (from project root):

```powershell
cd Frontend
npm install
npm run dev
```

If your scripts use different commands, check each `package.json` in `Backend` and `Frontend`.

