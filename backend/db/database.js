const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const config = require('../src/config');

const dbDir = path.dirname(config.dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new sqlite3.Database(config.dbPath);

const initDb = () => {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS sessions (
        id TEXT PRIMARY KEY,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT,
        role TEXT CHECK(role IN ('user', 'assistant')),
        content TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (session_id) REFERENCES sessions(id)
      )
    `);
  });
};

const ensureSession = (sessionId) =>
  new Promise((resolve, reject) => {
    db.run(
      `
      INSERT INTO sessions (id)
      VALUES (?)
      ON CONFLICT(id) DO UPDATE SET updated_at = CURRENT_TIMESTAMP
    `,
      [sessionId],
      (err) => {
        if (err) return reject(err);
        resolve();
      }
    );
  });

const insertMessage = (sessionId, role, content) =>
  new Promise((resolve, reject) => {
    db.run(
      `
      INSERT INTO messages (session_id, role, content)
      VALUES (?, ?, ?)
    `,
      [sessionId, role, content],
      function (err) {
        if (err) return reject(err);
        resolve(this.lastID);
      }
    );
  });

const getConversation = (sessionId) =>
  new Promise((resolve, reject) => {
    db.all(
      `
      SELECT id, session_id, role, content, created_at
      FROM messages
      WHERE session_id = ?
      ORDER BY created_at ASC, id ASC
    `,
      [sessionId],
      (err, rows) => {
        if (err) return reject(err);
        resolve(rows);
      }
    );
  });

const getRecentPairs = (sessionId, pairCount = 5) =>
  new Promise((resolve, reject) => {
    const limit = pairCount * 2;
    db.all(
      `
      SELECT id, session_id, role, content, created_at
      FROM messages
      WHERE session_id = ?
      ORDER BY created_at DESC, id DESC
      LIMIT ?
    `,
      [sessionId, limit],
      (err, rows) => {
        if (err) return reject(err);
        const ordered = rows.reverse();
        resolve(ordered);
      }
    );
  });

const getSessions = () =>
  new Promise((resolve, reject) => {
    db.all(
      `
      SELECT id, created_at, updated_at
      FROM sessions
      ORDER BY updated_at DESC
    `,
      [],
      (err, rows) => {
        if (err) return reject(err);
        resolve(rows);
      }
    );
  });

module.exports = {
  db,
  initDb,
  ensureSession,
  insertMessage,
  getConversation,
  getRecentPairs,
  getSessions
};

