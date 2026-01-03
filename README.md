# Real-Time Video Chat and Messaging App

A powerful, high-performance real-time communication platform featuring video calling, instant messaging, and secure authentication. Built with a modern tech stack focusing on scalability and low-latency interaction.

---

## 🚀 Features

- **Real-time Video Calls**: High-quality video and audio communication powered by WebRTC.
- **Instant Messaging**: Seamless chat experience with real-time updates using Socket.io.
- **Secure Authentication**: User registration and login with JWT-based sessions and password hashing (Bcrypt).
- **Responsive Design**: Premium UI built with React that works beautifully across desktop and mobile devices.
- **Database Integration**: Reliable data storage using MongoDB and Mongoose.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **State & Routing**: React Router DOM (v7)
- **Communication**: [Socket.io Client](https://socket.io/), WebRTC
- **Build Tool**: Webpack 5

### Backend
- **Environment**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Real-time**: [Socket.io](https://socket.io/)
- **Database**: [MongoDB](https://www.mongodb.com/) (Mongoose ODM)
- **Security**: JWT (JSON Web Tokens), Bcrypt.js

---

## 📂 Project Structure

```text
.
├── backend/            # Express server, Socket.io logic, and Database models
│   ├── src/
│   │   ├── models/     # Mongoose schemas
│   │   ├── routes/     # API endpoints
│   │   ├── services/   # Business logic
│   │   └── server.ts   # Entry point
│   └── package.json
├── frontend/           # React application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── hooks/      # Custom React hooks (WebRTC, Sockets)
│   │   ├── pages/      # Main application views
│   │   └── App.tsx     # Main application component
│   └── package.json
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/faizanullahkhan34/realtime-video-chat-app.git
   cd realtime-video-chat-app
   ```

2. **Setup Backend**:
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend/` directory:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```
   Start backend: `npm run dev`

3. **Setup Frontend**:
   ```bash
   cd ../frontend
   npm install
   ```
   Create a `.env` file in the `frontend/` directory:
   ```env
   VITE_BACKEND_URL=http://localhost:5000
   ```
   Start frontend: `npm start`

---

## 🛡️ License
Distributed under the ISC License. See `LICENSE` for more information.

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

---
Created by [Faizan Khan](https://github.com/faizanullahkhan34)
