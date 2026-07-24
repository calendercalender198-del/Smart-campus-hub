# College ERP (MERN) — All Modules

Your entire feature list (Transport, Events, Clubs, Complaints, Fees,
Examination, AI Features, Notifications, Communication, Parent Portal,
Analytics) is powered by **one generic CRUD engine**, not 150 separate
pieces of code. That's what makes this fast to build, extend, and deploy.

How it works:
- `backend/modules.js` — the single config file listing all 11 modules and
  their sub-features (e.g. Transport → LiveGPS, BusRoute, Driver...).
- `backend/models/genericModel.js` + `controllers/genericController.js` +
  `routes/genericRoutes.js` — one generic Mongoose schema + CRUD controller,
  reused for every module.
- Adding a **new module** = add one entry to `modules.js`. No new files needed.
- Adding a **new sub-feature** inside a module = add one string to `subTypes`
  in `modules.js` (backend) and `moduleList.js` (frontend). No new code.

## Run locally

### 1. Backend
```bash
cd backend
cp .env.example .env     # fill in MONGO_URI, JWT_SECRET, ANTHROPIC_API_KEY
npm install
npm run dev              # http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev               # http://localhost:5173
```

Register a user (choose role: student/faculty/parent/admin), log in, and every
module appears in the sidebar with working Create / List / Resolve / Delete.

## API pattern (same for every module)
```
GET    /api/:module            list all records (supports ?type=, ?status=)
GET    /api/:module/:id        get one
POST   /api/:module            create
PUT    /api/:module/:id        update
PATCH  /api/:module/:id/status add status update (used by Complaint tracking)
DELETE /api/:module/:id        delete
```
`:module` = transport | events | clubs | complaints | fees | examination |
ai-features | notifications | communication | parent-portal | analytics

Special routes:
```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
POST /api/ai/ask   -> { prompt } -> { reply }   (Chatbot / Study Planner / Resume Builder / Quiz Generator...)
```

## Deploy fast (free tier friendly)

**Database — MongoDB Atlas**
1. Create a free cluster at mongodb.com/atlas
2. Get connection string, put it in backend `.env` as `MONGO_URI`

**Backend — Render.com**
1. Push `backend/` to GitHub
2. New Web Service on Render → connect repo
3. Build command: `npm install` · Start command: `npm start`
4. Add env vars: `MONGO_URI`, `JWT_SECRET`, `ANTHROPIC_API_KEY`

**Frontend — Vercel**
1. Push `frontend/` to GitHub
2. Import project on vercel.com → framework: Vite
3. Env var: `VITE_API_URL = https://<your-render-backend>.onrender.com/api`
4. Deploy

Total time to a live URL: ~15–20 minutes.

## Extending a module with real fields (optional, later)
Right now every record has `type`, `title`, `description`, `status`,
`statusTimeline`, and a free-form `data` object for anything module-specific
(e.g. bus number, GPA, payment amount). Send those extra fields inside
`data: {...}` from the frontend form — no backend schema change needed.
When a module grows complex enough to need strict validation (e.g. Fees
with amount/currency/gateway), give me the word and I'll split it into its
own dedicated Mongoose schema + controller.
