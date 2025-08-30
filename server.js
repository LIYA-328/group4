// server.js
// Express server for 星途智伴组 site
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();

// Basic security headers and gzip are omitted for brevity; focus on core requirements
app.use(cors());
app.use(express.json());

// Static files
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir, { maxAge: 0, etag: false, lastModified: false }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Removed: music proxy endpoint (player removed from UI)

// SPA fallback: serve index.html for unknown routes
app.get('*', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';
app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});