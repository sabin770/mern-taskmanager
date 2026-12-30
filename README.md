# ✅ TaskFlow — Full-Stack MERN Task Manager

**Live Demo:** https://taskmanagernp-ashen.vercel.app

A production-ready task management application built with the MERN stack (MongoDB, Express, React, Node.js) featuring **Khalti payment integration**, **premium subscriptions**, **Cloudinary profile pictures**, and **automated email reminders via Resend**.

---

## 📸 Screenshots

### Auth Page
![](screenshots/login.png)

### Dashboard View
![](screenshots/dashboard.png)

### Profile Page
![](screenshots/profile.png)

### Premium Payment Page
![](screenshots/premium-page.png)

### Khalti Payment Gateway
![](screenshots/khalti-payment.png)

### Premium Activated
![](screenshots/premium-activated.png)

### Payment History
![](screenshots/premium-history-page.png)

### Email Notification
![](screenshots/email.png)

---

## 🚀 Deployment Stack

| Service | Platform | Purpose |
|---------|----------|---------|
| Frontend | **Vercel** | React app hosting, free forever |
| Backend | **Render** | Node/Express API, free tier |
| Database | **MongoDB Atlas** | Cloud database, 512MB free |
| Email | **Resend** | Transactional emails, 100/day free |
| Media | **Cloudinary** | Profile picture storage, 25GB free |

### Live URLs

- Frontend: https://taskmanagernp-ashen.vercel.app
- Backend: https://your-service-name.onrender.com

---

## 📁 Project Structure

```
mern-taskmanager/
├── backend/
│   ├── config/
│   │   ├── db.js                 # MongoDB connection
│   │   └── cloudinary.js         # Cloudinary SDK configuration
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication middleware
│   │   └── errorHandler.js       # Global error handler
│   ├── models/
│   │   ├── User.js               # User schema (bcrypt + JWT + avatar)
│   │   ├── Task.js               # Task schema
│   │   └── Payment.js            # Payment transaction history
│   ├── routes/
│   │   ├── auth.js               # Register, Login, Profile, Avatar upload
│   │   ├── tasks.js              # Full CRUD for tasks
│   │   └── payment.js            # Khalti payment routes
│   ├── services/
│   │   ├── emailService.js       # Resend email notifications
│   │   ├── khaltiService.js      # Khalti API integration + mock mode
│   │   └── reminderCron.js       # Automated task reminder cron
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js                 # Express app entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Navbar.js
│       │   ├── StatsBar.js
│       │   ├── Filters.js
│       │   ├── TaskCard.js
│       │   ├── TaskModal.js
│       │   ├── PrivateRoute.js
│       │   ├── PremiumBadge.js
│       │   ├── Footer.js
│       │   ├── Toggle.js
│       │   ├── HoldButton.js
│       │   ├── Skeleton.js
│       │   └── icons.js          # Custom SVG icon set
│       ├── context/
│       │   └── AuthContext.js
│       ├── hooks/
│       │   ├── useTasks.js
│       │   ├── usePremium.js
│       │   ├── useMagnetic.js    # Magnetic button interaction
│       │   └── useTilt.js        # Pointer-tilt card interaction
│       ├── pages/
│       │   ├── AuthPage.js
│       │   ├── Dashboard.js
│       │   ├── ProfilePage.js    # Profile + avatar upload
│       │   ├── PremiumPage.js
│       │   ├── KhaltiCallback.js
│       │   ├── TermsPage.js
│       │   └── PrivacyPage.js
│       ├── utils/
│       │   └── api.js
│       ├── App.js
│       ├── index.js
│       └── index.css
│
├── screenshots/
├── package.json
└── README.md
```

---

## ✨ Features

### Backend
- **JWT Authentication** — Register, login, protected routes
- **Password Hashing** — bcryptjs with salt rounds
- **Full Task CRUD** — Create, Read, Update, Delete tasks
- **Filtering & Search** — Filter by status, priority; search by title/description
- **Task Stats** — Per-user counts by status
- **Khalti Payment Integration** — Two-step payment verification, with a mock mode for development
- **Cloudinary Avatar Upload** — Profile picture upload with automatic face-centered cropping
- **Email Notifications** — Welcome emails, payment receipts, task reminders via Resend
- **Cron Jobs** — Automated daily reminders at 8:00 AM
- **Payment Tracking** — Full transaction history in MongoDB

### Premium Features
- 📧 **Email Reminders** — Daily task deadline reminders at 8 AM
- 🧾 **Payment Receipt** — Themed HTML receipt via email
- ⭐ **Premium Badge** — Visible badge in navbar
- 🔔 **Notification Settings** — Control reminder frequency

### Frontend
- Auth flow with JWT stored in localStorage
- Profile page with Cloudinary avatar upload
- Dashboard with task grid and live stats
- Status tabs, priority filter, search and sort
- Create/Edit task modal
- Progress bar showing completion %
- Toast notifications
- Skeleton loading states
- Premium upgrade page with Khalti payment
- Terms of Service and Privacy Policy pages
- Fully responsive, mobile-first design

---

## 🛠️ Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Community Server or Atlas account

### 1. Clone & Install
```bash
git clone https://github.com/sabin770/mern-taskmanager.git
cd mern-taskmanager
npm run install-all
```

### 2. Configure Backend
```bash
cd backend
cp .env.example .env
```

Fill in `.env`:
```env
NODE_ENV=development
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/mern_taskmanager

JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=30d

KHALTI_LIVE_SECRET_KEY=your_khalti_key
KHALTI_URL=https://dev.khalti.com/api/v2/
KHALTI_AFTER_PAYMENT_URL=http://localhost:3000/khalti-payment

# Set to true to simulate successful payments without calling Khalti at all —
# useful while developing, or if Khalti's sandbox is temporarily unreachable
MOCK_PAYMENTS=false

# Cloudinary (profile picture uploads) — from cloudinary.com dashboard
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# For local development use Gmail SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_FROM_ADDRESS=your@gmail.com

# For production use Resend
RESEND_API_KEY=re_xxxxxxxxxxxxxxxx

CLIENT_URL=http://localhost:3000
```

### 3. Configure Frontend
```bash
cd frontend
```

Create `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Run Development Servers
```bash
npm run dev
```
- Backend → `http://localhost:5000`
- Frontend → `http://localhost:3000`

### 5. Test Khalti Payment
Using Khalti's sandbox (`KHALTI_URL=https://dev.khalti.com/api/v2/` with a test secret key from your Khalti merchant dashboard → Keys):

- Khalti ID: `9800000000` – `9800000005`
- MPIN: `1111`
- OTP: `987654`

Or set `MOCK_PAYMENTS=true` to skip Khalti entirely and simulate a successful payment, useful while Khalti's sandbox is down or for quick local testing.

---

## 🚀 Production Deployment

### Database — MongoDB Atlas (Free)
1. Create account at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free cluster
3. Go to **Network Access** → Add `0.0.0.0/0`
4. Copy the connection string

### Backend — Render (Free)
1. Go to [render.com](https://render.com) → sign up with GitHub
2. New → Web Service → select repo
3. Set **Root Directory** to `backend`
4. Set **Build Command** to `npm install` and **Start Command** to `npm start`
5. Add environment variables in the **Environment** tab (same keys as the local `.env` above, with production values — `KHALTI_URL` set to `https://khalti.com/api/v2/` with a **live** secret key if accepting real payments, `CLIENT_URL` and `KHALTI_AFTER_PAYMENT_URL` pointing at your actual Vercel domain)
6. Deploy — Render auto-detects Node.js and redeploys automatically on every push to `main`

### Frontend — Vercel (Free)
1. Go to [vercel.com](https://vercel.com) → sign up with GitHub
2. Import your repo
3. Set **Root Directory** to `frontend`
4. Add environment variable:

```env
REACT_APP_API_URL=https://your-render-url.onrender.com/api
```

5. Deploy

### Media — Cloudinary (Free)
1. Go to [cloudinary.com](https://cloudinary.com) → sign up free
2. Copy **Cloud name**, **API Key**, **API Secret** from the dashboard
3. Add all three to Render's environment variables

### Email — Resend (Free, 100 emails/day)
1. Go to [resend.com](https://resend.com) → sign up free
2. Create API Key
3. Add `RESEND_API_KEY` to Render variables
4. Emails send from `onboarding@resend.dev` on free plan

---

## 📡 API Reference

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register user | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/me` | Get current user | ✅ |
| PUT | `/api/auth/profile` | Update profile | ✅ |
| POST | `/api/auth/avatar` | Upload profile picture | ✅ |

### Tasks
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/tasks` | List tasks (with filters) | ✅ |
| GET | `/api/tasks/:id` | Get single task | ✅ |
| POST | `/api/tasks` | Create task | ✅ |
| PUT | `/api/tasks/:id` | Update task | ✅ |
| PATCH | `/api/tasks/:id/status` | Update status only | ✅ |
| DELETE | `/api/tasks/:id` | Delete task | ✅ |
| DELETE | `/api/tasks` | Delete all completed | ✅ |

### Payment
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/payment/plans` | Get available plans | ✅ |
| POST | `/api/payment/initiate` | Start Khalti payment | ✅ |
| POST | `/api/payment/verify` | Verify after redirect | ✅ |
| GET | `/api/payment/history` | Payment history | ✅ |
| GET | `/api/payment/status` | Premium status | ✅ |
| PUT | `/api/payment/notifications` | Update preferences | ✅ |

### Query Parameters (GET /api/tasks)

```
?status=todo|in-progress|completed
?priority=low|medium|high
?search=keyword
?sort=-createdAt|createdAt|dueDate|-priority
```

---

## 💳 Payment Flow

```
User clicks "Upgrade to Premium"
    ↓
Choose Monthly (NPR 299) or Yearly (NPR 1999)
    ↓
Backend calls Khalti API → gets payment URL
    ↓
User redirected to Khalti payment page
    ↓
User completes payment
    ↓
Khalti redirects back with pidx token
    ↓
Backend verifies pidx with Khalti API
    ↓
MongoDB updated: isPremium = true
    ↓
Receipt email sent via Resend
    ↓
User sees Premium badge
```

---

## 📧 Email System (Resend)

Three automated emails:

| Email | Trigger | Content |
|-------|---------|---------|
| Welcome | User registers | Account confirmation + getting started |
| Receipt | Successful payment | Transaction ID, plan details, expiry |
| Reminder | Daily cron 8:00 AM | Overdue tasks + due-soon tasks list |

> **Why Resend instead of Gmail SMTP?**
> Render and most cloud platforms restrict outbound SMTP ports (587/465) to prevent spam. Resend uses HTTPS port 443 which is never blocked, making it reliable in production.

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| Database | MongoDB + Mongoose |
| Backend | Node.js + Express |
| Auth | JWT + bcryptjs |
| Validation | express-validator |
| Payments | Khalti API v2 |
| Media Storage | Cloudinary |
| File Uploads | Multer |
| Emails | Resend (production) / Nodemailer (local) |
| Cron Jobs | node-cron |
| Frontend | React 18 |
| Routing | React Router v6 |
| HTTP Client | Axios |
| Notifications | react-hot-toast |
| Dates | date-fns |
| Hosting (Frontend) | Vercel |
| Hosting (Backend) | Render |
| Database (Cloud) | MongoDB Atlas |

---

## 🐛 Known Issues & Solutions

| Problem | Cause | Solution |
|---------|-------|----------|
| IPv6 DNS error | Node.js resolves localhost to ::1 | Use `127.0.0.1` directly |
| Atlas SRV DNS block | ISP blocks SRV lookups | Use direct connection string or local MongoDB |
| Email timeout in production | Render restricts SMTP ports | Switched to Resend (HTTPS) |
| CORS error on Vercel | Wrong CLIENT_URL in Render | Allow all `*.vercel.app` in CORS config |
| dotenv not loading | Loaded after require() calls | Move `dotenv.config()` to first line |
| Khalti payment hangs indefinitely | No request timeout set on axios | Added 15s timeout to Khalti calls, 20s to frontend axios instance |
| Khalti returns 401 Invalid token | Live secret key used against sandbox URL (or vice versa) | Match `KHALTI_URL` and `KHALTI_LIVE_SECRET_KEY` to the same environment (both live, or both test) |
| Khalti sandbox unreachable | Third-party outage | Added `MOCK_PAYMENTS` flag to simulate payments during development |

---

## 📄 License
MIT

---

## 👤 Author

**Sabin Sapkota**
- GitHub: [@sabin770](https://github.com/sabin770)
- Email: sabintapkota@gmail.com

---

## 🙏 Acknowledgments

- [Khalti](https://khalti.com) — Nepal's leading payment gateway
- [Resend](https://resend.com) — Modern email API
- [Cloudinary](https://cloudinary.com) — Image hosting and transformation
- [Render](https://render.com) — Backend hosting
- [Vercel](https://vercel.com) — Frontend hosting
- [MongoDB Atlas](https://cloud.mongodb.com) — Cloud database
- All open-source contributors
```
