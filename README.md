# 🧠 Brain Challenge

### A 30-Day Brain Training Mobile Application

Brain Challenge is a mobile application designed to improve cognitive skills through daily interactive games. Players complete a structured 30-day challenge featuring five brain-training categories: Math, Memory, Logic, Pattern Recognition and Word.

## 📲 Download the Android App

**[Download Brain Challenge APK](https://github.com/MridulKhanal7wayne/brain-challenge/releases/latest)**

Download the latest Android APK from GitHub Releases and install it on your Android device.

## 🚀 Features

- **30-Day Challenge:** Structured daily brain-training experience.
- **Five Game Categories:** Math, Memory, Logic, Pattern and Word.
- **Time-Based Unlocking:** Each new challenge day unlocks after 24 hours.
- **Game Timers:** Server-side timer validation for individual games.
- **User Authentication:** Registration and login using JWT.
- **Score Tracking:** Tracks user scores and game history.
- **Progress Tracking:** Monitor completed games and daily progress.
- **Leaderboard:** Backend leaderboard functionality.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Mobile Frontend | React Native, Expo, TypeScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| API Communication | Axios |

## 🌐 Live Backend

**Backend API:** https://brain-challenge-n9rt.onrender.com

## 📁 Project Structure

```text
brain-challenge/
│
├── backend/
│   ├── seed/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── assets/
│   ├── src/
│   │   ├── app/
│   │   └── services/
│   ├── package.json
│   └── app.json
│
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/MridulKhanal7wayne/brain-challenge.git
cd brain-challenge
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Configure the API base URL in:

`frontend/src/services/api.ts`

Replace the production API URL with your backend URL when running a separate local development environment.

Start Expo:

```bash
npx expo start
```

## 🔐 Security

- Environment variables are excluded from version control.
- Passwords are handled through backend authentication logic.
- Game timing and answer validation are handled server-side.
- Protected API routes use JWT authentication.

Never commit your actual `.env` file or database credentials.

## 📌 Project Status

The application includes its core authentication, gameplay, challenge scheduling and progress-tracking functionality. The backend is deployed on Render, and an Android APK is available through GitHub Releases.

## 👨‍💻 Developer

**Mridul Khanal**

GitHub: [MridulKhanal7wayne](https://github.com/MridulKhanal7wayne)

Project Repository: [Brain Challenge](https://github.com/MridulKhanal7wayne/brain-challenge)

Android App: [Download APK](https://github.com/MridulKhanal7wayne/brain-challenge/releases/latest)
