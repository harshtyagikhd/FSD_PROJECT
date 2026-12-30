# CodeSnip — Smart Reusable Code Snippet Vault

- **Name:** Harsh Tyagi
- **Roll Number:** 2500320100534
- **Class / Section:** CSE-21
- **GitHub Repository:** https://github.com/harshtyagikhd/FSD_PROJECT
- **Live Deployment URL:** https://codesnip-fsd.vercel.app

![CodeSnip Live Dashboard](screenshots/codesnip-dashboard.png)

## Overview
**CodeSnip** is a full-stack **MERN** web application for saving, searching, customizing, practicing, and sharing the most commonly used developer and coursework code snippets (Express, MongoDB/Mongoose, React, C++ DSA, Python Flask, SQL, CSS, and Git commands).

## Key & Unique Features
- **Full CRUD (MongoDB Atlas):** Create, edit, and delete snippets with Mongoose validation and timestamps.
- **Smart Fill Variables (`{{PLACEHOLDER}}`) *(Unique!)*:** Automatically detects tokens like `{{PORT}}`, `{{MODEL}}`, `{{DB_NAME}}`, or `{{ROUTE}}` inside any snippet and renders live input boxes that update the code *before* copying or downloading.
- **Exam Prep Practice Mode *(Unique!)*:** Click the eye icon on any snippet to blur/hide the code for self-testing, click **Reveal Code**, and mark it **Memorized** (persisted in MongoDB and tracked in the Stats Bar).
- **Syntax Highlighting & Dark/Light Mode:** VS Code-style colored code blocks with persistent theme preference.
- **1-Click Copy + Copy as Markdown + Download File:** Increments MongoDB copy count atomically (`$inc`), copies wrapped in Markdown fences, or downloads directly as `.js` / `.cpp` / `.py` / `.sql` / `.css` / `.sh`.
- **Shareable Read-Only Link (`/s/:id`):** Clean standalone snippet page anyone can open, customize with Smart Fill, copy, or download from.
- **Search, Language Pills, Subject Folders & Sort:** Filter by `FSD Lab`, `DSA`, `DBMS`, `Web UI`, `Git & CLI`, `Exam Prep`, Favorites (`★`), or sort by `Most Copied` / `Newest`.
- **Keyboard Shortcuts:** Press `/` or `Ctrl+K` (`Cmd+K`) to focus search, `Esc` to close the modal.
- **Export / Import JSON Backup:** One-click JSON backup export and bulk import restore.
- **12 Pre-Seeded Everyday Snippets:** Ready out of the box — Express Server Starter, Mongoose Connect & Model, Express REST CRUD Routes, React Fetch Hook, React Live Search Filter, JWT Auth Middleware, C++ Binary Search, C++ BFS Graph Traversal, Python Flask API, SQL Essential Queries, CSS Flexbox Center, and Git Daily Commands.

## Tech Stack
- **Frontend:** React (Vite), CSS (custom dark/light design tokens), `react-syntax-highlighter`, `lucide-react`
- **Backend:** Node.js, Express.js (Vercel Serverless Function at `api/index.js` + local `server/server.js`), `cors`, `dotenv`
- **Database:** MongoDB Atlas (`codesnipDB`) + Mongoose

## Folder Structure
```text
FSD_PROJECT/
├── api/
│   └── index.js             # Vercel serverless Express entry
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Navbar, StatsBar, SnippetCard, SnippetModal
│   │   ├── pages/           # SharedView (/s/:id)
│   │   ├── api.js           # Fetch helpers + Smart Fill + Download
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── server/                  # Express + MongoDB backend
│   ├── models/Snippet.js
│   ├── routes/snippetRoutes.js
│   ├── seed.js              # 12 starter snippets
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── screenshots/
│   └── codesnip-dashboard.png
├── package.json
├── vercel.json              # Unified frontend + API build & rewrites
└── README.md
```

## REST API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/snippets` | List/filter snippets (`?search=`, `?lang=`, `?subject=`, `?favorite=true`, `?sort=`) |
| `GET` | `/api/snippets/stats` | Return total, favorites, memorized, copy count, and languages count |
| `GET` | `/api/snippets/:id` | Get one snippet (for Edit & `/s/:id` share page) |
| `POST` | `/api/snippets` | Create a new snippet |
| `POST` | `/api/snippets/import` | Bulk import JSON backup |
| `PUT` | `/api/snippets/:id` | Update a snippet |
| `PATCH` | `/api/snippets/:id/favorite` | Toggle favorite/pin status |
| `PATCH` | `/api/snippets/:id/memorized` | Toggle Exam Prep memorized status |
| `PATCH` | `/api/snippets/:id/copy` | Increment copy counter atomically (`$inc`) |
| `DELETE` | `/api/snippets/:id` | Delete a snippet |

## How to Run Locally

### 1. Backend (`server/`)
```bash
cd server
npm install
# Copy .env.example to .env and set MONGODB_URI (local MongoDB or Atlas)
npm run seed   # Loads 12 commonly used starter snippets
npm start      # Runs at http://localhost:5000
```

### 2. Frontend (`client/`)
```bash
cd client
npm install
npm run dev    # Runs at http://localhost:5173
```

## Deployment
- **Hosted on:** Vercel (`vercel.json` builds `client/dist` and deploys `api/index.js` as a serverless function)
- **Database:** MongoDB Atlas (`codesnipDB` on AWS Mumbai `ap-south-1`, connected via encrypted `MONGODB_URI` environment variable)
- **Live URL:** https://codesnip-fsd.vercel.app

## Evaluation Checklist
| Criteria | Evidence |
|---|---|
| MERN implementation | React (Vite) frontend, Express/Node backend, MongoDB Atlas (`codesnipDB`) |
| Functionality | Full CRUD, Smart Fill variables, Exam Prep blur mode, search/filter/sort, `/s/:id` sharing, JSON export/import |
| Deployment | Live and verified at https://codesnip-fsd.vercel.app (12 seeded snippets loaded from Atlas) |
| GitHub | https://github.com/harshtyagikhd/FSD_PROJECT (60+ meaningful commits authored solely by `harshtyagikhd`) |
| README | Overview, live screenshot, tech stack, API table, setup, and live URL documented |
