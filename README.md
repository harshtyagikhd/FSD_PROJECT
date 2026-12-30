# CodeSnip — Smart Reusable Code Snippet Vault

- **Name:** Harsh Tyagi
- **Roll Number:** 2500320100534
- **Class / Section:** CSE-21
- **GitHub Repository:** https://github.com/harshtyagikhd/FSD_PROJECT
- **Live Deployment URL:** _Add your deployed Vercel URL here after hosting_

## Overview
**CodeSnip** is a fast, simple **MERN Stack** web application for saving, searching, customizing, practicing, and sharing the most commonly used code snippets (Express, MongoDB/Mongoose, React, C++ DSA, Python, SQL, CSS, and Git commands).

## Key & Unique Features
- **Full CRUD:** Create, edit, and delete snippets stored in MongoDB.
- **Smart Fill Variables (`{{PLACEHOLDER}}`):** Automatically detects tokens like `{{PORT}}`, `{{MODEL}}`, or `{{DB_NAME}}` and renders live input boxes to customize code *before* copying or downloading.
- **Exam Prep Practice Mode:** Blur/hide code lines on any snippet to test yourself, click **Reveal Code**, and mark it **Memorized**.
- **Syntax Highlighting & Dark/Light Mode:** Clean VS Code-style colored code blocks.
- **1-Click Copy + Copy as Markdown + Download File:** Updates MongoDB copy count, wraps code in Markdown fences, or downloads as `.js` / `.cpp` / `.py` / `.sql` / `.css` / `.sh`.
- **Shareable Read-Only Link (`/s/:id`):** Standalone distraction-free snippet page.
- **Search, Language Pills, Subject Folders & Sort:** Filter by folder, favorites (`★`), or sort by `Most Copied` / `Newest`.
- **Keyboard Shortcuts:** `/` or `Ctrl+K` focuses search, `Esc` closes the modal.
- **Export / Import JSON Backup:** One-click backup and restore.
- **12 Pre-Seeded Everyday Snippets:** Run `npm run seed` to load Express, Mongoose, REST CRUD, React, JWT, C++ DSA, Flask, SQL, CSS, and Git snippets.

## Tech Stack
- **Frontend:** React (Vite), CSS, `react-syntax-highlighter`, `lucide-react`
- **Backend:** Node.js, Express.js, `cors`, `dotenv`
- **Database:** MongoDB + Mongoose

## Folder Structure
```text
FSD_PROJECT/
├── api/index.js             # Vercel serverless API entry
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Navbar, StatsBar, SnippetCard, SnippetModal
│   │   ├── pages/           # SharedView (/s/:id)
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── server/                  # Express + MongoDB backend
│   ├── models/Snippet.js
│   ├── routes/snippetRoutes.js
│   ├── seed.js              # 12 starter snippets
│   ├── server.js
│   └── package.json
├── vercel.json
└── README.md
```

## REST API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/snippets` | List/filter snippets (`?search=`, `?lang=`, `?subject=`, `?favorite=true`, `?sort=`) |
| `GET` | `/api/snippets/stats` | Get total, favorite, memorized, copy, and language counts |
| `GET` | `/api/snippets/:id` | Get one snippet (for Edit & `/s/:id` share page) |
| `POST` | `/api/snippets` | Create a new snippet |
| `POST` | `/api/snippets/import` | Bulk import JSON backup |
| `PUT` | `/api/snippets/:id` | Update a snippet |
| `PATCH` | `/api/snippets/:id/favorite` | Toggle favorite/pin |
| `PATCH` | `/api/snippets/:id/memorized` | Toggle Exam Prep memorized status |
| `PATCH` | `/api/snippets/:id/copy` | Increment copy counter |
| `DELETE` | `/api/snippets/:id` | Delete a snippet |

## How to Run Locally

### 1. Start the Backend (`server/`)
```bash
cd server
npm install
# Copy .env.example to .env and set MONGODB_URI (local MongoDB or Atlas)
npm run seed   # Loads 12 commonly used starter snippets
npm start      # Runs at http://localhost:5000
```

### 2. Start the Frontend (`client/`)
```bash
cd client
npm install
npm run dev    # Runs at http://localhost:5173
```

## Deployment (Vercel + MongoDB Atlas)
1. Create a free M0 cluster on MongoDB Atlas and allow Network Access (`0.0.0.0/0`).
2. Import this repo on Vercel (uses `vercel.json` + `api/index.js` automatically).
3. Add environment variable `MONGODB_URI` in Vercel Project Settings.
4. Deploy and add your live URL above.

## Screenshots
_Attach screenshots of the CodeSnip dashboard, Smart Fill variables, Exam Prep blur mode, and `/s/:id` share page here._
