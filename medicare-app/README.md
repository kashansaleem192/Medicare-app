# 🏥 MediCare - Medical Appointment & Records Management System

A full-stack mobile application built with **React Native** (Frontend) + **Node.js/Express** (Backend) + **MongoDB** (Database).

---

## 📁 Project Structure

```
medicare-app/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Business logic
│   ├── middleware/      # JWT auth middleware
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   └── .env.example
└── frontend/
    ├── navigation/      # React Navigation setup
    ├── screens/         # All app screens
    ├── services/        # Axios API service
    └── App.js
```

---

## 🚀 Setup Instructions

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npx expo start
```

> ⚠️ Update `BASE_URL` in `frontend/services/api.js` with your machine's IP if running on a physical device.

---

## 📡 API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/signup` | ❌ | Register new user |
| POST | `/api/login` | ❌ | Login & get token |
| GET | `/api/user/profile` | ✅ | Get user profile |
| PUT | `/api/user/update` | ✅ | Update profile |
| POST | `/api/appointments/book` | ✅ | Book appointment |
| GET | `/api/appointments/upcoming` | ✅ | Get upcoming appointments |
| GET | `/api/appointments/history` | ✅ | Get past appointments |
| PUT | `/api/appointments/:id/cancel` | ✅ | Cancel appointment |
| GET | `/api/records` | ✅ | Get medical records |
| POST | `/api/records/upload` | ✅ | Add medical record |
| DELETE | `/api/records/:id` | ✅ | Delete medical record |

> Protected routes require: `Authorization: Bearer <token>`

---

## 📱 Screens

1. **Splash Screen** - App branding, auto-redirects
2. **Login Screen** - Email + Password login
3. **Signup Screen** - New user registration
4. **Home Screen** - Dashboard with quick navigation
5. **Book Appointment** - Doctor, date, time slot selection with clash detection
6. **Upcoming Appointments** - Future appointments with cancel option
7. **Appointment History** - Past visits
8. **Medical Records** - Upload and manage records
9. **Profile Screen** - View and edit personal info

---

## 🔑 Key Features

- ✅ JWT Authentication
- ✅ Appointment clash detection (same doctor, same date & time)
- ✅ Password hashing with bcrypt
- ✅ Protected API routes
- ✅ Pull-to-refresh on list screens
- ✅ File uploads for medical records (multer)
- ✅ Cancel appointments
- ✅ Delete records

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React Native (Expo) |
| Navigation | React Navigation v6 |
| HTTP Client | Axios |
| Storage | AsyncStorage |
| Backend | Node.js + Express |
| Auth | JWT + bcryptjs |
| Database | MongoDB + Mongoose |
| File Upload | Multer |
