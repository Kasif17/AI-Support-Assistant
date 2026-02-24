const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const config = require('./config');
const { initDb } = require('./db');
const { loadDocs } = require('./services/docsService');
const chatRoutes = require('./routes/chatRoutes');

initDb();
loadDocs();

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: config.frontendUrl,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
  })
);

app.use(morgan('combined'));

const limiter = rateLimit({
  windowMs: config.rateLimitWindowMs,
  max: config.rateLimitMax,
  standardHeaders: true,
  legacyHeaders: false
});

app.use(limiter);

app.use('/api', chatRoutes);

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(config.port, () => {
  console.log(`Backend listening on port ${config.port}`);
});

