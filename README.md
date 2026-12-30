# SpendWise
Personal finance tracker (MongoDB, Express, React, Node). Needs Node 20+ and MongoDB (local or Atlas).

## Run
1. `cd server && npm install && cp .env.example .env` (edit values), then `npm run dev`
2. `cd client && npm install && npm run dev`, then open http://localhost:5173

## Architecture
Server: routes → controllers → services → models, with validators and middleware.
Client: pages → components and hooks → api. Tests: `cd server && npm test`.
On Render, add a rewrite `/*` → `/index.html` to the static site.

## API
`/api/auth/{register,login,logout,me}`, `/api/transactions[/:id]`, `/api/analytics/summary`, `/api/health`

## Deploy (Render)
- Web service: root `server`, build `npm install`, start `npm start`. Set NODE_ENV=production, MONGO_URI, JWT_SECRET, CLIENT_URL.
- Static site: root `client`, build `npm install && npm run build`, publish `dist`, set VITE_API_URL=https://YOUR-API.onrender.com/api
- The two onrender.com addresses are different sites, so some browsers block the login cookie. Use one custom domain (app. and api.) to avoid this.

## Not built yet
Budgets, custom categories, password reset and change, profile and settings, date filters, charts, reports, recurring entries, CSV export, dark theme, routing and landing page, automated tests.
# spend-wise
