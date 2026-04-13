# 🎯 LeadCRM — Client Lead Management System

A full-stack CRM application to manage client leads from website contact forms. Built with React, Node.js/Express, and MongoDB.

---

## 📸 Features

- **Lead Listing** — View all leads with name, email, company, source, and status
- **Lead Detail** — Full profile with contact info, original message, editable fields
- **Status Management** — Update lead status: `new → contacted → converted / lost`
- **Notes** — Add and delete timestamped notes per lead
- **Follow-ups** — Schedule follow-up tasks with due dates, mark as complete
- **Search & Filter** — Filter by status, source, or search by name/email/company
- **Dashboard** — Stats overview and lead pipeline visualization
- **Secure Admin Auth** — JWT-based authentication, bcrypt-hashed passwords
- **Pagination** — Handles large datasets gracefully

---

## 🛠 Tech Stack

| Layer     | Technology            |
|-----------|-----------------------|
| Frontend  | React 18, React Router v6 |
| Backend   | Node.js, Express      |
| Database  | MongoDB + Mongoose    |
| Auth      | JWT + bcryptjs        |
| Styling   | Custom CSS (no UI library) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- npm

### 1. Clone the repo

```bash
git clone https://github.com/TarunSaiNalla/crm-app.git
cd crm-app
```

### 2. Install dependencies

```bash
npm run install:all
```

### 3. Configure environment

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/crm_leads
JWT_SECRET=your_super_secret_key_here
```

### 4. Run the app

**Backend** (Terminal 1):
```bash
npm run dev:backend
```

**Frontend** (Terminal 2):
```bash
npm run dev:frontend
```

Frontend → http://localhost:3000  
Backend API → http://localhost:5000

---

## 🔐 First-Time Setup

1. Open http://localhost:3000
2. Click the **"Setup"** tab on the login screen
3. Create your admin account (only one admin allowed)
4. Login and start managing leads!

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create admin (first time only) |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/leads` | List all leads (with filters) |
| GET | `/api/leads/stats` | Dashboard statistics |
| GET | `/api/leads/:id` | Get single lead |
| POST | `/api/leads` | Create new lead |
| PUT | `/api/leads/:id` | Update lead |
| DELETE | `/api/leads/:id` | Delete lead |
| POST | `/api/leads/:id/notes` | Add note |
| DELETE | `/api/leads/:id/notes/:noteId` | Delete note |
| POST | `/api/leads/:id/followups` | Add follow-up |
| PUT | `/api/leads/:id/followups/:fupId` | Toggle follow-up complete |

### Query Params for GET /api/leads

| Param | Example | Description |
|-------|---------|-------------|
| `search` | `?search=john` | Search name/email/company |
| `status` | `?status=new` | Filter by status |
| `source` | `?source=Website` | Filter by source |
| `page` | `?page=2` | Pagination |
| `limit` | `?limit=20` | Results per page |

---

## 📁 Project Structure

```
crm-app/
├── backend/
│   ├── models/
│   │   ├── Lead.js         # Lead schema (notes, follow-ups)
│   │   └── User.js         # Admin user schema
│   ├── routes/
│   │   ├── auth.js         # Auth routes
│   │   └── leads.js        # Lead CRUD routes
│   ├── middleware/
│   │   └── auth.js         # JWT middleware
│   ├── server.js           # Express app entry
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── components/
│   │   │   └── Layout.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Leads.js
│   │   │   └── LeadDetail.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

---

## 🌐 Deploying

### Backend (Railway / Render)
1. Push to GitHub
2. Connect repo to Railway or Render
3. Set environment variables: `MONGO_URI`, `JWT_SECRET`, `PORT`

### Frontend (Vercel / Netlify)
1. Set build command: `npm run build`
2. Set publish directory: `frontend/build`
3. Set environment variable: `REACT_APP_API_URL=https://your-backend-url.com`

> **Note:** Update `axios` base URL in frontend if deploying separately. In development, the `"proxy"` in `frontend/package.json` handles this automatically.

---

## 📄 License

MIT © [TarunSaiNalla](https://github.com/TarunSaiNalla)
