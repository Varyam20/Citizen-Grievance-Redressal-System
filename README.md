# 🚀 Citizen Grievance Redressal System (CGRS)

A full-stack web application that enables citizens to raise complaints, authorities to manage them and provides a transparent grievance resolution workflow.

---

## 🌐 Live Demo

* 🔗 Frontend: https://citizen-grievance-redressal-system.vercel.app
* 🔗 Backend API: https://cgrs-backend.onrender.com

> ⏳ The backend is hosted on Render's free plan and sleeps when idle, so the first request can take up to a minute. After that, the site responds normally.

---

## 📌 Features

### 👤 Citizen

* Register & Login securely (JWT-based authentication)
* Create complaints with images
* View personal complaints
* Browse all complaints
* Upvote issues to highlight importance
* Reopen resolved or rejected complaints
* Delete their own complaints

### 🏢 Authority

* View department-specific complaints
* Five departments seeded for demo purposes (Roads, Water, Electricity, Sanitation & General)
* Update complaint status (Submitted → In Progress → On Hold / Resolved / Rejected : spams)
* Add comments on complaints
* Get emails when a new complaint is filed or an existing one is deleted

### 📢 System Features

* 📧 Email notifications on new, deleted, updated, commented and reopened complaints (Resend; sent to a demo inbox in this deployment)
* 🖼 Image uploads (Cloudinary)
* 🔍 Duplicate complaint detection
* 🔐 Rate limiting & security middleware
* 📊 Structured complaint tracking system
* 👌 Only valid email domains acceptable
* ⛏️ Order complaints based on no. of upvotes, date created, last commented/updated
* 🗃️ Filter complaints based on location, status
---

## 🏗️ Tech Stack

### Frontend

* React (Vite)
* React Router
* Axios
* Tailwind CSS

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)

### Services

* MongoDB Atlas (Database)
* Cloudinary (Image storage)
* Resend (Email service)
* Render (Backend deployment)
* Vercel (Frontend deployment)

---

## ⚙️ Architecture

```
Frontend (Vercel)
      ↓
Backend API (Render)
      ↓
MongoDB Atlas
      ↓
Cloudinary (Images)
      ↓
Resend (Emails)
```

---

## 🔐 Environment Variables

### Backend (`backend/.env`)

Copy [`backend/.env.example`](backend/.env.example) to `backend/.env`.

| Variable | Required | Purpose |
|---|---|---|
| `MONGO_URI` | ✅ | MongoDB connection string (Atlas or local) |
| `JWT_SECRET` | ✅ | Secret used to sign login tokens |
| `PORT` | | Defaults to `5000` |
| `RESEND_API_KEY`, `DEMO_EMAIL` | | Email notifications (disabled if not set) |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | | Photo uploads |
| `SEED_PASSWORD` | | Password for the demo accounts created by `npm run seed` |

### Frontend (`frontend/.env`)

```
VITE_API_URL=http://localhost:5000/api
```

If not set, the frontend uses the deployed backend (`https://cgrs-backend.onrender.com/api`).

---

## 📁 Project Structure

```
backend/
  server.js           Express app: middleware, routes, DB connection
  config/             Cloudinary setup
  middleware/         JWT auth and role checks
  models/             Mongoose models (User, Complaint)
  routes/             /api/auth and /api/complaints
  scripts/seed.js     Creates demo accounts and sample complaints
  utils/              Email service (Resend)
  uploads/            Sample images and images from before the move to Cloudinary
frontend/
  src/pages/          One component per route
  src/components/     Navbar, location autocomplete, duplicate-complaint modal
  src/utils/          Shared constants (API URL, departments) and helpers
docs/
  diagrams/           Data flow (DFD) and UML diagrams
  screenshots/        Screenshots used in this README
  srs.pdf             Software Requirements Specification
```

---

## 🧪 Demo Credentials

All demo accounts share the same password: `TODO_SET_AFTER_SEEDING`

| Role | Email |
|---|---|
| 👤 Citizen | `citizen@cgrs.in` |
| 🏢 Authority (Roads) | `roads@cgrs.in` |
| 🏢 Authority (Water) | `water@cgrs.in` |
| 🏢 Authority (Electricity) | `electricity@cgrs.in` |
| 🏢 Authority (Sanitation) | `sanitation@cgrs.in` |
| 🏢 Authority (General) | `general@cgrs.in` |

You can also register your own citizen account.

---

## 🚀 Local Setup

### 1️⃣ Clone Repository

```
git clone https://github.com/Codersworld-23/Citizen-Grievance-Redressal-System.git
cd Citizen-Grievance-Redressal-System
```

---

Requires Node.js 20.19+ and a MongoDB database (local or Atlas).

### 2️⃣ Backend Setup

```
cd backend
npm install
copy .env.example .env      # then fill in MONGO_URI and JWT_SECRET
npm run seed                # optional: demo accounts + sample complaints (needs SEED_PASSWORD)
npm run dev
```

The API runs at http://localhost:5000.

---

### 3️⃣ Frontend Setup

Create `frontend/.env` containing `VITE_API_URL=http://localhost:5000/api`, then:

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

---

## 🔧 Deployment

### Backend (Render)

* Connected GitHub repo
* Set environment variables
* Start command:

```
node server.js
```

### Frontend (Vercel)

* Framework: Vite
* Build command:

```
npm run build
```

* Output directory:

```
dist
```

---

## 📸 Screenshots

### 🔐 Authentication

#### 💠 Login Page

![Login Page](docs/screenshots/home.png)

#### 💠 Register Page

![Register Page](docs/screenshots/RegistrationPage.png)

#### 💠 Valid Email And Domain Check

![String Check](docs/screenshots/registrationValidation.png)
![Domain Check](docs/screenshots/gmailValidation.png)

---

### 👤 Citizen Dashboard

#### 💠 Create New Complaint

![New Complaint](docs/screenshots/newComplaints.png)

#### 💠 My Complaints

![My Complaints](docs/screenshots/my-complaints.png)

#### 💠 All Complaints Feed

![All Complaints](docs/screenshots/all-complaints.png)

#### 💠 Complaint Detail View

![Complaint Detail](docs/screenshots/complaint-detail.png)

#### 💠 Duplicate Complaint Check

![Complaint Detail](docs/screenshots/duplicacyCheck.png)

---

### 🏢 Authority Dashboard

#### 💠 Authority Panel

![Authority Dashboard](docs/screenshots/authority-dashboard.png)

#### 💠 Status Update & Comments

![Status Update](docs/screenshots/status-update.png)
![Status Update](docs/screenshots/comment.png)

#### 💠 Sorting And Filtering

![Filter By Status](docs/screenshots/status-sort.png)
![Filter By Area / Sort](docs/screenshots/sortingAreaFiltering.png)

---

### 📧 System Features

#### 💠 Email Notification (Resend)

![New Complaint Filed](docs/screenshots/new.jpg)
![Complaint Deleted](docs/screenshots/dlt.jpg)
![Status Updated](docs/screenshots/upd.jpg)
![New Comment](docs/screenshots/cmnt.jpg)
![Notification Bar View](docs/screenshots/notif.jpg)

---

## 💡 Future Improvements

* 🔍 AI-based complaint categorization
* 📊 Analytics dashboard for authorities
* 🌍 Admin panel for surveillance
* 🌦 Weather-based insights (for civic issues)

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first.

---

## 👩‍💻 Author

**Princy Garg**

* GitHub: https://github.com/Codersworld-23
* Email: [princygarg2004@gmail.com](mailto:princygarg2004@gmail.com)

---

## ⭐ Show your support

If you like this project, give it a ⭐ on GitHub!