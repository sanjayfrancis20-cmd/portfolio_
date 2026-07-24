const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend and admin panel
app.use(cors({
  origin: '*', // Allow all origins for development and Docker container networking
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Register API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api', require('./routes/cms'));
app.use('/api/contact', require('./routes/messages'));
app.use('/api/rich-content', require('./routes/richContent'));

// Root endpoint / health check
app.get('/', (req, res) => {
  res.json({ status: 'running', service: 'portfolio-cms-backend-api' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`CMS Express backend API running on port ${PORT}`);
  });
}

module.exports = app;
