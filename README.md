# 🚗 DriveEasy — Premium Car Rental Platform

A full-stack MERN car rental web application with a **light blue & white** theme.

---

## 📁 Project Structure

```
Car-Rental/
├── frontend/          # React 18 + Vite + Tailwind CSS
├── backend/           # Node.js + Express + MongoDB
└── admin/             # React Admin Panel (see admin/README.md)
```

---

## ⚙️ Environment Files — MUST CREATE

### 1. Backend `.env`
```bash
cp backend/.env.example backend/.env
# Then edit backend/.env with your values
```

| Variable | Description | Required |
|---|---|---|
| `PORT` | Server port (default `5000`) | No |
| `MONGO_URI` | MongoDB Atlas connection string | **Yes** |
| `JWT_SECRET` | Long random secret for JWT signing | **Yes** |
| `JWT_EXPIRES_IN` | Token expiry e.g. `7d` | No |
| `FRONTEND_URL` | Frontend origin for CORS | **Yes** |
| `SMTP_HOST` | SMTP server (e.g. `smtp.gmail.com`) | No* |
| `SMTP_PORT` | SMTP port (e.g. `587`) | No* |
| `SMTP_SECURE` | `true` for port 465, else `false` | No* |
| `SMTP_USER` | Your email address | No* |
| `SMTP_PASS` | Gmail App Password | No* |
| `CONTACT_EMAIL` | Where contact form emails go | No* |

> \* Optional — contact form still shows success in demo mode without SMTP.

### 2. Frontend `.env`
```bash
cp frontend/.env.example frontend/.env
# Then edit frontend/.env
```

| Variable | Description | Required |
|---|---|---|
| `VITE_BACKEND_URL` | Backend URL e.g. `http://localhost:5000` | **Yes** |

---

## 🚀 Local Development Setup

### Prerequisites
- Node.js v18+ and npm
- A MongoDB Atlas account (free tier works great)

### Step 1 — MongoDB Atlas Setup
1. Go to https://cloud.mongodb.com and create a free cluster
2. Create a database user with read/write access
3. Whitelist your IP (or use `0.0.0.0/0` for dev)
4. Copy the connection string (choose **Node.js** driver)

### Step 2 — Backend
```bash
cd backend
cp .env.example .env
# Edit .env — paste your MONGO_URI and set JWT_SECRET

npm install
npm run dev        # starts on http://localhost:5000
```

### Step 3 — Frontend
```bash
cd frontend
cp .env.example .env
# Confirm VITE_BACKEND_URL=http://localhost:5000

npm install
npm run dev        # starts on http://localhost:5173
```

### Step 4 — Open the app
Visit **http://localhost:5173** in your browser.

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Sign in |
| GET | `/api/auth/me` | 🔒 | Get current user |

### Cars
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/cars` | — | List all cars |
| GET | `/api/cars/:id` | — | Get one car |
| POST | `/api/cars` | 🔑 Admin | Add car |
| PUT | `/api/cars/:id` | 🔑 Admin | Update car |
| DELETE | `/api/cars/:id` | 🔑 Admin | Delete car |

### Bookings
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/bookings` | 🔒 | Create booking |
| GET | `/api/bookings/my` | 🔒 | My bookings |
| GET | `/api/bookings` | 🔑 Admin | All bookings |
| PATCH | `/api/bookings/:id/cancel` | 🔒 | Cancel booking |
| PATCH | `/api/bookings/:id/status` | 🔑 Admin | Update status |

### Other
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/contact` | — | Contact form |
| GET | `/api/health` | — | Health check |

---

## 🎨 Color Theme

| Token | Value | Usage |
|---|---|---|
| Primary Blue | `#0ea5e9` (sky-500) | Buttons, accents |
| Light Blue BG | `#f0f9ff` (sky-50) | Page background |
| Surface | `#ffffff` | Cards, navbar |
| Border | `#bae6fd` (sky-200) | Input borders, card borders |
| Text | `#0f172a` (slate-900) | Body text |
| Muted | `#64748b` (slate-500) | Subtitles, labels |

---

## 🚢 Production Deployment

### Backend (Render / Railway / Fly.io)
1. Push to GitHub
2. Create a Web Service pointing to `backend/`
3. Set all `.env` variables in the dashboard
4. Deploy — note the deployed URL (e.g. `https://your-api.onrender.com`)

### Frontend (Vercel / Netlify)
1. Connect repo
2. Set root to `frontend/`
3. Set `VITE_BACKEND_URL=https://your-api.onrender.com`
4. Deploy

---

## 📸 Pages

| Page | Route |
|---|---|
| Home | `/` |
| Car Listing | `/cars` |
| Car Detail + Booking | `/cars/:id` |
| Login | `/login` |
| Sign Up | `/signup` |
| My Bookings | `/my-bookings` |
| Contact | `/contact` |
