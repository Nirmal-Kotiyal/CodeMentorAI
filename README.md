# CodeMentorAI 🚀

**Async Code Submission Platform with AI Feedback**

A full-stack web application where developers can submit code challenges and receive asynchronous feedback via email — powered by background queues and AI.

---

## 🌟 Features

- ✍️ Submit coding problems & solutions
- 📬 Get async feedback via email (mocked or AI-powered)
- 🧠 Admin dashboard to manage problems & submissions
- 🔐 JWT Auth with secure refresh token flow
- 📦 Queue-based job processing (BullMQ + Redis)
- 🧪 Unit & integration tests (Jest + Supertest)
- ⚙️ GitHub Actions CI/CD with lint, test, and Docker build
- 🐳 Fully Dockerized for local & cloud deployment

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router, Server Actions), TailwindCSS
- **Backend**: Node.js (via Next API Routes), MongoDB, Redis
- **Authentication**: JWT, refresh tokens, secure cookies
- **Queue**: BullMQ for feedback generation & email delivery
- **Email**: Nodemailer with mailtrap.io or real SMTP
- **Deployment**: Vercel (Frontend) + Render/Fly.io (Backend API + Worker)

---

## 📁 Project Structure

```
/app               # Next.js pages & routes
/lib               # Shared utilities (auth, db, api clients)
/components        # UI components (Button, Card, etc.)
/models            # MongoDB schemas using Mongoose
/api               # API endpoints (problem, submission, auth)
/workers           # Background jobs (AI feedback, email)
/scripts           # Seeders, CLI scripts
```
---

## ✅ Setup Instructions

### 1. Clone the repo

```bash
git clone https://github.com/your-username/codementorai
cd codementorai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create your `.env`

```env
MONGODB_URI=your_mongo_uri
JWT_SECRET=super_secret
REDIS_URL=redis://localhost:6379
EMAIL_USER=username
EMAIL_PASS=password
BASE_URL=http://localhost:3000
```

### 4. Run the dev server

```bash
npm run dev
```

### 5. Start Redis and worker

```bash
docker run -p 6379:6379 redis
npm run worker
```

---

## 🧪 Testing

```bash
npm run test
```

---

## 🤖 AI Feedback (Optional)

Use OpenAI API (or mock it):

```env
OPENAI_API_KEY=sk-...
```

Feedback is generated asynchronously and emailed after submission.

---

## 📦 Docker Deployment

```bash
docker build -t codementorai .
docker run -p 3000:3000 codementorai
```

---

## 🙋‍♂️ Why This Project?

This project demonstrates senior-level knowledge in:

- Full-stack architecture
- Scalable async job handling
- Secure token-based auth
- CI/CD pipelines and containerization
- Practical business use case for hiring platforms

---

## 📅 Created by Nirmal Kotiyal

📧 nirmal.kotiyal@gmail.com  
🔗 [LinkedIn](https://linkedin.com/in/nirmal-kotiyal-6ba042195)  
💻 [GitHub](https://github.com/Nirmal-Kotiyal)

---

> Interview-ready. Real-world architecture. Built for scale.
