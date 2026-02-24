const express = require('express');

const {
  ensureSession,
  insertMessage,
  getConversation,
  getRecentPairs,
  getSessions
} = require('../db/database');

const {
  getRelevantDocs
} = require('../services/docs.service');

const router = express.Router();

const FALLBACK =
  "Sorry, I don’t have information about that.";

router.post('/chat', async (req, res) => {

  try {

    const { sessionId, message } = req.body || {};

    if (!sessionId) {
      return res.status(400).json({
        error: "Missing sessionId"
      });
    }

    if (!message) {
      return res.status(400).json({
        error: "Missing message"
      });
    }

    await ensureSession(sessionId);

    await insertMessage(
      sessionId,
      "user",
      message
    );

    const relevantDocs =
      getRelevantDocs(message, 1);


    let reply;


    if (!relevantDocs ||
        relevantDocs.length === 0) {

      reply = FALLBACK;

    }
    else {

      reply = relevantDocs[0].content;

    }

    await insertMessage(
      sessionId,
      "assistant",
      reply
    );


    return res.json({
      reply,
      tokensUsed: 0
    });


  }
  catch (err) {

    console.error(
      "Error in /api/chat:",
      err
    );

    return res.status(500).json({
      error: "Database failure"
    });

  }

});


router.get(
  '/conversations/:sessionId',
  async (req, res) => {

    try {

      const { sessionId } =
        req.params;

      if (!sessionId) {

        return res.status(400).json({
          error: "Missing sessionId"
        });

      }

      const messages =
        await getConversation(
          sessionId
        );

      return res.json({
        messages
      });

    }
    catch (err) {

      console.error(err);

      return res.status(500).json({
        error: "Database failure"
      });

    }

});


router.get(
  '/sessions',
  async (req, res) => {

    try {

      const sessions =
        await getSessions();

      return res.json({
        sessions
      });

    }
    catch (err) {

      console.error(err);

      return res.status(500).json({
        error: "Database failure"
      });

    }

});


module.exports = router;