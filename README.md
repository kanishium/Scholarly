# 🎓 Scholarly

**A full-stack college discovery platform** where students can explore, filter, compare colleges and courses — and administrators can manage all content through a dedicated dashboard.

🔗 [Live Demo](https://internship-web-app-mu.vercel.app/universities)

---

## 📸 Preview

<img width="938" height="473" alt="image" src="https://github.com/user-attachments/assets/aad58cd6-855d-4352-abcb-d0ac4078e3e7" />
<img width="943" height="474" alt="image" src="https://github.com/user-attachments/assets/6dc4318f-4d8d-45fb-afb6-8e7ee9f9b60b" />



---

## ✨ Features

**Student Side**
- Browse and search colleges by name, state, or course
- Filter colleges by fees range, course type, and location
- Compare multiple colleges side by side
- Submit enquiries directly from the platform (automated email via Nodemailer)

**Admin Side**
- Secure admin login with role-based JWT authentication
- Full CRUD operations on college listings and blog posts
- Protected dashboard routes — inaccessible to regular users
- Manage course data, descriptions, and media

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, MongoDB Atlas |
| Auth | JWT, Bcrypt |
| Email | Nodemailer |
| Deployment | Vercel (Frontend), Render (Backend), MongoDB Atlas (DB) |

---

## 🏗️ Architecture

```
Client (React on Vercel)
        │
        ▼
REST API (Express on Render)
        │
        ▼
MongoDB Atlas (Cloud Database)
```

The app follows a standard **3-tier architecture** — frontend, backend API, and cloud database are all independently deployed and communicate over HTTP.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)
- A Gmail account for Nodemailer SMTP

### 1. Clone the repositories

```bash
# Frontend
git clone https://github.com/kanishkium/scholarly-client
cd scholarly-client

# Backend
git clone https://github.com/kanishkium/scholarly-server
cd scholarly-server
```

### 2. Install dependencies

```bash
# In both /client and /server
npm install
```

### 3. Set up environment variables

Create a `.env` file in the `/server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_ADMIN_SECRET=your_admin_jwt_secret
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
```

Create a `.env` file in the `/client` directory:

```env
VITE_API_URL=http://localhost:5000
```

### 4. Run locally

```bash
# Start backend (from /server)
npm run dev

# Start frontend (from /client)
npm run dev
```

Frontend runs on `http://localhost:5173` — Backend runs on `http://localhost:5000`

---

## 📁 Folder Structure

```
scholarly-server/
├── controllers/       # Route handler logic
├── middleware/        # JWT auth & role verification
├── models/            # Mongoose schemas (College, User, Blog)
├── routes/            # Express route definitions
├── utils/             # Nodemailer config, helpers
└── server.js          # Entry point

scholarly-client/
├── src/
│   ├── components/    # Reusable UI components
│   ├── pages/         # Route-level page components
│   ├── context/       # Auth context (user + admin)
│   ├── hooks/         # Custom React hooks
│   └── App.jsx        # Root component + routing
```

---

## 🔐 Authentication Flow

```
User logs in → Password verified with Bcrypt
             → JWT issued with role claim (user / admin)
             → Token stored in localStorage
             → Protected routes check token + role on every request
```

Admin routes return `403 Forbidden` for non-admin tokens, even if a valid user token is provided.

---

## 📬 Email Enquiry Flow

```
Student submits enquiry form
      │
      ▼
Express API receives POST /enquiry
      │
      ▼
Nodemailer sends email via Gmail SMTP
      │
      ▼
College admin receives enquiry in inbox
```

---

## 🌐 Deployment

| Service | Platform | Notes |
|---|---|---|
| Frontend | Vercel | Auto-deploys on push to `main` |
| Backend | Render | Free tier — cold start ~30s on first request |
| Database | MongoDB Atlas | M0 free cluster |

> **Note:** Render's free tier spins down after inactivity. The first API request may take 20–30 seconds to respond. Subsequent requests are fast.

---

## 🤝 Contributing

Pull requests are welcome. For major changes, open an issue first to discuss what you'd like to change.

---

## 📄 License

[MIT](LICENSE)

---

<p align="center">Built with ❤️ by <a href="https://kanishkkumar.dev">Kanishk Kumar</a></p>
