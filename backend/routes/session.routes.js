const express = require('express');
const { getSessions } = require('../db/database');

const router = express.Router();

router.get('/sessions', async (req, res) => {
  try {
    const sessions = await getSessions();
    return res.json({ sessions });
  } catch (err) {
    console.error('Error in /api/sessions:', err);
    return res.status(500).json({ error: 'Database failure' });
  }
});

module.exports = router;

