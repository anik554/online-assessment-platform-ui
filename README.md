# 🧪 Online Assessment Platform

A full-stack web application for creating and managing online exams. Built with **Next.js (frontend)** and **Express + MongoDB (backend)**, it supports multiple question types, exam scheduling, candidate management, and real-time exam participation.

---

## 🚀 Tech Stack

### Frontend

* Next.js 16 (App Router, Turbopack)
* React 19 (Server & Client Components)
* Tailwind CSS
* TanStack Query (React Query)
* Framer Motion
* Lucide React

### Backend

* Node.js + Express 5
* TypeScript
* MongoDB + Mongoose
* JWT Authentication
* bcryptjs (password hashing)

### DevOps & Deployment

* Vercel (Frontend + Serverless Backend)
* Environment Variables for configuration

---

## 📦 Project Structure

```
online-assessment-platform/
├── src/
│   ├── app/                     # Next.js App Router pages
│   │   ├── (dashboardLayout)/  # Protected routes
│   │   ├── api/                 # Optional API routes
│   │   └── layout.tsx
│   ├── components/              # Reusable UI components
│   ├── hooks/                   # Custom hooks (queries/mutations)
│   ├── services/                # API service layer
│   ├── utils/                   # Helper functions
│   └── server/                  # Express backend (if integrated)
├── public/                      # Static assets
├── .env.local                   # Environment variables
├── vercel.json                  # Deployment config
└── package.json
```

---

## ⚙️ Setup & Installation

### Prerequisites

* Node.js 20+
* MongoDB (Local / Atlas)
* Git

---

### 1. Clone Repository

```bash
git clone https://github.com/your-username/online-assessment-platform.git
cd online-assessment-platform
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Environment Variables

Create a `.env.local` file:

```env
# Frontend
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1

# Backend
PORT=5000
MONGODB_URI=mongodb://localhost:27017/online-assessment
JWT_ACCESS_SECRET=your_secret_key
JWT_ACCESS_EXPIRES=1d
```

---

### 4. Run Development Server

#### Frontend

```bash
npm run dev
```

#### Backend

```bash
npm run server
```

#### Full Stack (Recommended)

```json
"dev:full": "concurrently \"npm run dev\" \"npm run server\""
```

```bash
npm run dev:full
```

---

### 5. Production Build

```bash
npm run build
npm start
```

---

## 🧪 Features

### 👨‍💼 For Employers (Test Creators)

* Create exams (title, duration, candidate limit, schedule)
* Add questions:

  * MCQ (single/multiple correct)
  * Text-based answers
* Preview exams before publishing
* Manage questions (edit, delete, reorder)
* View candidate results *(coming soon)*

---

### 👨‍🎓 For Candidates

* Take exams with real-time timer
* Answer MCQ and descriptive questions
* Auto-submit on timeout
* View results after completion

---

## 🔌 API Endpoints

| Method | Endpoint                      | Description           |
| ------ | ----------------------------- | --------------------- |
| POST   | /api/v1/exam                  | Create exam           |
| GET    | /api/v1/exam                  | Get all exams         |
| GET    | /api/v1/exam/:id              | Get exam by ID        |
| PUT    | /api/v1/exam/:id              | Update exam           |
| DELETE | /api/v1/exam/:id              | Delete exam           |
| POST   | /api/v1/question              | Create question       |
| GET    | /api/v1/question/exam/:examId | Get questions by exam |

---

## 🧠 Architecture Highlights

* Clean separation of frontend and backend logic
* Scalable folder structure for large applications
* React Query for caching and server-state management
* JWT-based authentication with role-based routing
* Modular, reusable UI components

---

## 🔐 Authentication Flow

* User logs in → receives JWT token
* Token stored in secure cookies
* Role-based redirect:

  * `/admin/dashboard`
  * `/candidate/dashboard`
* Protected routes handled via middleware

---

## 🌐 Offline Mode Strategy

To ensure reliability during exams:

* **Service Worker + Cache API**

  * Cache exam assets and questions

* **IndexedDB Storage**

  * Save answers locally in real-time

* **Heartbeat System**

  * Detect connectivity loss
  * Auto-switch to offline mode

* **Auto Sync**

  * Sync answers when connection restores

* **Local Timer**

  * Prevent manipulation using system clock

* **Conflict Handling**

  * Resolve duplicate or delayed submissions

---

## 🤖 AI Tools Used

* GitHub Copilot → code generation & productivity
* ChatGPT → debugging, refactoring, documentation
* Claude → architecture understanding
* V0.dev → UI scaffolding
* Tabnine → team-based AI suggestions

---

## 🔮 Future Improvements

* Candidate result analytics dashboard
* Anti-cheating mechanisms (tab switch detection, webcam monitoring)
* Real-time proctoring system
* Role-based access control (RBAC)
* WebSocket-based live exam updates

---

## 👨‍💻 Author

**Anik Imtiaz**
Full Stack Developer (React / Next.js / Node.js)

---

## ⭐ Support

If you found this project helpful, consider giving it a star ⭐ on GitHub.
