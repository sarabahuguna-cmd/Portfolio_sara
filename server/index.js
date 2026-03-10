require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// Routes
app.use('/api/projects', require('./routes/projects'));
app.use('/api/contact', require('./routes/contact'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Portfolio API is running ✨' });
});

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✨ MongoDB connected!');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

const PORT = process.env.PORT || 5000;

// Export the app for Vercel
module.exports = app;

// Only listen if running locally (not in Vercel/Production serverless context)
if (process.env.NODE_ENV !== 'production' && require.main === module) {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`🌸 Server running on http://localhost:${PORT}`);
    });
  });
} else {
  // In serverless, just connect to DB
  connectDB();
}

