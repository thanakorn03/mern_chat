# MERN Chat Application

A full-stack real-time chat application built with the MERN stack.

## Project Structure

```
eeee/
├── client/          # React frontend
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── server/          # Node.js backend
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   ├── socket/
    │   └── utils/
    ├── server.js
    └── package.json
```

## Technologies Used

### Backend
- **Node.js & Express** - Server framework
- **MongoDB & Mongoose** - Database
- **Socket.io** - Real-time communication
- **Cloudinary** - Image hosting
- **JWT & Bcrypt** - Authentication & security

### Frontend
- **React & Vite** - UI framework
- **Zustand** - State management
- **Socket.io-client** - Real-time connection
- **Lucide React** - Icons
- **React Hot Toast** - Notifications
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed and running

### Installation

1. **Install server dependencies**
```bash
cd server
npm install
```

2. **Install client dependencies**
```bash
cd client
npm install
```

### Configuration

Update `server/.env` with your credentials:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/mern-chat
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Running the Application

1. **Start the backend server**
```bash
cd server
npm run dev
```
Server runs on: http://localhost:3000

2. **Start the frontend (in a new terminal)**
```bash
cd client
npm run dev
```
Client runs on: http://localhost:5173

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `PUT /api/auth/update-profile` - Update profile picture
- `GET /api/auth/check` - Check authentication

### Messages
- `GET /api/messages/users` - Get all users
- `GET /api/messages/:id` - Get messages with user
- `POST /api/messages/send/:id` - Send message

## Features

✅ User authentication (signup/login/logout)
✅ Real-time messaging
✅ Online user status
✅ Image upload for profile pictures
✅ Image sharing in chat
✅ JWT token-based auth
✅ Responsive design
✅ Modern UI with Tailwind CSS
"# MERN Chat Application" 
