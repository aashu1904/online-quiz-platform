// Core dependencies
const express = require('express');
const connectDB = require('./config/database');
const quizRoutes = require('./routes/quizRoutes');

// Initialize Express application
const app = express();

// ==================== MIDDLEWARE ====================
// Parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// Parse JSON request bodies
app.use(express.json());

// Serve static files (CSS, images, etc.)
app.use(express.static('public'));

// Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// ==================== DATABASE CONNECTION ====================
// Connect to MongoDB before starting server
connectDB();

// ==================== ROUTES ====================
// All quiz routes
app.use('/', quizRoutes);

// 404 - Page not found
app.use((req, res) => {
  res.status(404).send('Page not found');
});

// ==================== START SERVER ====================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✓ Server is running on http://localhost:${PORT}`);
  console.log(`✓ Open your browser and go to http://localhost:${PORT}`);
});
