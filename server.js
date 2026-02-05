require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const db = require('./config/db');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Existing routes
const authRouter = require('./routes/auth');
const dashboardRouter = require('./routes/dashboard');
const checkoutRouter = require('./routes/checkout');
app.use('/api/auth', authRouter);
app.use('/api', dashboardRouter);
app.use('/api', checkoutRouter);

// ✅ NEW e-commerce routes
app.use('/api', require('./routes/categories'));
app.use('/api', require('./routes/products'));
app.use('/api', require('./routes/cart'));
app.use('/api', require('./routes/order'));

// Serve landing page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Initialize DB schema if not exist
const schema = fs.readFileSync(path.join(__dirname, '../database/schema.sql'), 'utf8');
db.exec(schema, (err) => {
  if (err) console.error('Error initializing DB:', err);
});

// HTTP redirect server
const http = require('http');
const httpServer = http.createServer((req, res) => {
  res.writeHead(301, { Location: `https://${req.headers.host}${req.url}` });
  res.end();
});
httpServer.listen(80, () => console.log('HTTP redirect on port 80'));

// HTTPS server
const httpsServer = require('./httpsServer')(app);
httpsServer.listen(443, () => console.log('HTTPS server on port 443'));
