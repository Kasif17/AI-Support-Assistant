const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const config = require('./src/config');
const { initDb } = require('./db/database');
const { loadDocs } = require('./services/docs.service');
const chatRoutes = require('./routes/chat.routes');
const sessionRoutes = require('./routes/session.routes');
const { errorHandler } = require('./middleware/error.middleware');

initDb();
loadDocs();

const app = express();

app.use(express.json());

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174"
  ],
  methods: ["GET", "POST"],
  credentials: true
}));

app.use(morgan('combined'));

const limiter = rateLimit({
  windowMs: config.rateLimitWindowMs,
  max: config.rateLimitMax,
  standardHeaders: true,
  legacyHeaders: false
});

app.use(limiter);

app.use('/api', chatRoutes);
app.use('/api', sessionRoutes);

app.use(errorHandler);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(config.port, () => {
  console.log(`Backend listening on port ${config.port}`);
});

