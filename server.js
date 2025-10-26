const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
// const nodemailer = require('nodemailer'); // Uncomment if you want to email admin

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from public/ if it exists, otherwise from the root directory
const publicDir = path.join(__dirname, 'public');
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));
  app.get(['/', '/index.html'], (req, res) => {
    res.sendFile(path.join(publicDir, 'index.html'));
  });
} else {
  app.use(express.static(__dirname));
  app.get(['/', '/index.html'], (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
  });
}

// In-memory storage for form submissions
const submissions = [];

// Endpoint to receive form submissions
app.post('/submit-form', (req, res) => {
  const formData = req.body;
  formData.id = Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
  formData.createdAt = new Date().toISOString();
  submissions.push(formData);
  console.log('Form submission received:', formData);
  res.json({ success: true, message: 'Form submitted successfully!' });
});

// Endpoint for admin to fetch all submissions
app.get('/admin/submissions', (req, res) => {
  // In a real app, add authentication here
  res.json({ success: true, submissions });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

