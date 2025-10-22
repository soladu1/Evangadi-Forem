const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
const port = 5500;

// ✅ Database connection
const dbConnection = require('./db/dbConfig');

// ✅ Import routes and middleware
const userRoute = require('./routes/userRoute');
const questionRoute = require('./routes/questionRoute');
const authMiddleware = require('./middleware/authMiddleware'); // <-- fixed spelling

// ✅ Enable CORS for your React frontend
app.use(cors({
  origin: 'http://localhost:5173', // Your React app URL (Vite default)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true
}));

// ✅ Middleware to parse JSON data
app.use(express.json());

// ✅ Use routes
app.use('/api/users', userRoute);
app.use('/api/questions', authMiddleware, questionRoute);

// ✅ Test root endpoint
app.get('/', (req, res) => {
  res.send('✅ Server is running successfully!');
});

// ✅ Start server after DB connection
async function start() {
  try {
    const result = await dbConnection.execute("SELECT 'test'");
    console.log("✅ Database connected successfully:", result);
    app.listen(port, () => {
      console.log(`🚀 Server running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
  }
}

start();

module.exports = app;
