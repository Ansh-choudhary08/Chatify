# 💬 Chatify

![Chatify Screenshot](/frontend/public/screenshot-for-readme.png)

> A full-stack real-time messaging application built with React, Node.js, Express, MongoDB, Socket.IO, Clerk authentication, and ImageKit media uploads.

---

## ✨ Features

- **🔐 Authentication & User Sync (Clerk)**
  - Sign up and sign in via Clerk (`@clerk/react` & `@clerk/express`)
  - Real-time user sync via Clerk webhooks (`/api/webhooks/clerk`) plus automatic fallback sync in `protectRoute` so users are always synced into MongoDB even if a webhook was missed
- **⚡ Real-Time Messaging (Socket.IO)**
  - Instant one-to-one messaging with live conversation list updates
  - Real-time online/offline user presence tracking
- **🖼️ Media Sharing (ImageKit)**
  - Upload and share images and videos (`multer` + `@imagekit/nodejs`)
- **🔔 Sound & Notification Effects**
  - Incoming message notification chime (Web Audio API) when sound is enabled
  - Optional keyboard typing sound effects (`keystroke1.mp3` – `keystroke4.mp3`)
  - Mute/unmute toggle persisted in `localStorage`
- **🎨 Customizable UI**
  - Light & Dark mode
  - 11 HeroUI theme presets
  - 13 custom chat wallpapers
  - Responsive layout for mobile and desktop
- **🐳 Production Ready**
  - Multi-stage `Dockerfile` serving the built Vite SPA from Express
  - Keep-alive cron job in production (`/health`)

---

## 🛠️ Tech Stack

### Frontend
- **React 19** + **Vite**
- **Tailwind CSS v4** + **HeroUI (`@heroui/react`)**
- **Zustand** (state management & persistence)
- **Socket.IO Client**
- **Axios**
- **Clerk (`@clerk/react`)**
- **Lucide React** & **React Hot Toast**

### Backend
- **Node.js** + **Express 5**
- **MongoDB** + **Mongoose**
- **Socket.IO**
- **Clerk (`@clerk/express` & `@clerk/backend`)**
- **ImageKit (`@imagekit/nodejs`)** + **Multer**
- **Cron**

---

## 📂 Project Structure

```text
chatify/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── message.controller.js
│   │   ├── lib/
│   │   │   ├── cron.js
│   │   │   ├── db.js
│   │   │   ├── imagekit.js
│   │   │   ├── socket.js
│   │   │   └── syncClerkUser.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── upload.middleware.js
│   │   ├── models/
│   │   │   ├── message.model.js
│   │   │   └── user.model.js
│   │   ├── routes/
│   │   │   ├── auth.route.js
│   │   │   └── message.route.js
│   │   ├── seeds/
│   │   │   └── user.seed.js
│   │   ├── webhooks/
│   │   │   └── clerk.webhook.js
│   │   └── index.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── public/
│   │   ├── sounds/                # keystroke1.mp3 - keystroke4.mp3
│   │   ├── wallpapers/            # 13 custom wallpaper images
│   │   └── ...
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/              # Auth UI components
│   │   │   ├── chat/              # ChatSidebar, ChatHeader, MessageList, ChatComposer, etc.
│   │   │   ├── AppLogo.jsx
│   │   │   ├── PageLoader.jsx
│   │   │   ├── ThemePresetPicker.jsx
│   │   │   ├── ThemeToggle.jsx
│   │   │   └── WallpaperPicker.jsx
│   │   ├── context/               # ThemeContext, WallpaperContext
│   │   ├── data/                  # Theme presets & wallpapers metadata
│   │   ├── hooks/                 # useKeyboardSound, useMediaQuery, useScrollToBottom, useSelectedConversation
│   │   ├── lib/                   # axios.js, imagekit.js, sound.js, utils.js
│   │   ├── pages/                 # AuthPage.jsx, ChatPage.jsx
│   │   ├── store/                 # useAuthStore.js, useChatStore.js
│   │   ├── styles/                # heroui-theme-presets.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   ├── package.json
│   └── vite.config.js
├── Dockerfile
├── .dockerignore
└── README.MD
```

---

## 🔐 Environment Variables

### Backend (`backend/.env`)

```env
PORT=3000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/Chatify?retryWrites=true&w=majority
CLERK_PUBLISHABLE_KEY=<your_clerk_publishable_key>
CLERK_SECRET_KEY=<your_clerk_secret_key>
CLERK_WEBHOOK_SIGNING_SECRET=<your_clerk_webhook_signing_secret>
IMAGEKIT_PRIVATE_KEY=<your_imagekit_private_key>
FRONTEND_URL=http://localhost:5173
```

> **Note on `MONGO_URI`:** Always include a dedicated database name (e.g., `/Chatify`) in your MongoDB Atlas URI so your app does not default to the shared `test` database. As a safeguard, `connectDB` also defaults `dbName` to `"Chatify"` when no database name is present in `MONGO_URI`.

### Frontend (`frontend/.env`)

```env
VITE_CLERK_PUBLISHABLE_KEY=<your_clerk_publishable_key>
# Optional: only needed if frontend and backend are deployed on separate origins
# VITE_API_URL=https://your-backend-url.onrender.com
```

> **Is a backend port needed in `frontend/.env`?**
> No, not for local development or single-server (Docker) deployments:
> - In **development**, `axios.js` and `useAuthStore.js` automatically point to `http://localhost:3000` (if you change `PORT` in `backend/.env`, set `VITE_API_URL=http://localhost:<PORT>` in `frontend/.env`).
> - In **production monolith (Docker)**, the frontend is served by Express on the same origin, so relative `/api` and `/` paths are used automatically.
> - In **split deployments** (e.g., Vercel frontend + Render backend), set `VITE_API_URL` to your deployed backend URL.

---

## ⚙️ Installation & Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/Ansh-choudhary08/Chatify.git
cd Chatify
```

### 2. Backend setup
```bash
cd backend
npm install
npm run dev
```

*(Optional)* Seed sample users into MongoDB:
```bash
npm run db:seed
```

### 3. Frontend setup
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and connects to the backend on `http://localhost:3000`.

---

## 📡 API & Webhook Endpoints

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/health` | Public | Health check endpoint |
| `POST` | `/api/webhooks/clerk` | Clerk Signature | Syncs `user.created`, `user.updated`, `user.deleted` events |
| `GET` | `/api/auth/check` | Protected | Returns the authenticated MongoDB user |
| `GET` | `/api/messages/users` | Protected | Returns all users except the logged-in user |
| `GET` | `/api/messages/conversations` | Protected | Returns recent chat partners sorted by latest message |
| `GET` | `/api/messages/:id` | Protected | Returns message history with user `:id` |
| `POST` | `/api/messages/send/:id` | Protected | Sends text and/or media (`media` form field) to user `:id` |

---

## 🌐 Deployment

### Option A: Docker Monolith (Recommended)
Build and run from the repository root using the included `Dockerfile`:
```bash
docker build --build-arg VITE_CLERK_PUBLISHABLE_KEY=<your_clerk_publishable_key> -t chatify .
docker run -p 3001:3001 --env-file backend/.env chatify
```

### Option B: Separate Frontend & Backend (e.g., Vercel + Render)
1. Deploy `backend/` to Render with all backend environment variables (`FRONTEND_URL` set to your Vercel URL, without a trailing slash).
2. Deploy `frontend/` to Vercel with `VITE_CLERK_PUBLISHABLE_KEY` and `VITE_API_URL` set to your Render backend URL.
3. Configure your Clerk Webhook endpoint to `https://<your-backend-url>/api/webhooks/clerk` (optional, as `protectRoute` also auto-syncs logged-in users).

---

## 👨‍💻 Author

**Ansh Choudhary**
- GitHub: [https://github.com/Ansh-choudhary08](https://github.com/Ansh-choudhary08)
- Portfolio: [https://ansh-choudhary-portfolio.netlify.app/](https://ansh-choudhary-portfolio.netlify.app/)
