const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// Force JSON content-type for all API responses
app.use('/api', (req, res, next) => {
  res.type('application/json');
  next();
});

// Serve JSON files with proper Content-Type
app.get('/api/v1/**/*.json', (req, res) => {
  const filePath = path.join(__dirname, req.path);
  res.type('application/json');
  res.sendFile(filePath, (err) => {
    if (err) {
      res.status(404).json({ error: 'API endpoint not found' });
    }
  });
});

// CORS headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'landing.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`StayNest Mock API Server running on http://localhost:${PORT}`);
  console.log(`API endpoints: http://localhost:${PORT}/api/v1/...`);
});
