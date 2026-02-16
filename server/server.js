const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./src/config/database');

const authRoutes = require('./src/routes/auth.routes');
const messageRoutes = require('./src/routes/message.routes');

const { app, server } = require('./src/socket/socket');

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
const Client_URL = process.env.Client_URL;

// Middleware
app.use(cors({
  origin: [Client_URL, 'http://localhost:5174'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-access-token'],
  credentials: true
}));
app.use(express.json({ limit: '10mb' })); // Parse JSON with larger limit for images
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/messages', messageRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to MERN Chat Backend!',
    status: 'Server is running successfully'
  });
});

if (!MONGODB_URI){
  console.log('MONGODB_URI environment variable is not set');
}else{
  connectDB().then(() => {
    console.log('Connected to MongoDB using Mongoose');
  }).catch((error) => {
    console.error('Error connecting to MongoDB using Mongoose:', error);
  });
}

// Health check route
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

// Start server and connect to database
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  connectDB();
});
