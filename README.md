# 🤖 AI-Powered Support Assistant

![App Screenshot](./screenshot1.png)

## 📌 Project Overview

AI-Powered Support Assistant with a React (Vite) frontend, Node.js/Express backend, and SQLite database.  
The assistant answers strictly from `backend/docs.json` using document-based retrieval.  

❗ **No OpenAI API is required.**  
All responses are generated only from your internal documentation.

Conversations are stored persistently using session-based chat history.

---

## 🚀 Features

- 💬 Real-time chat interface
- 📂 Answers strictly from `docs.json`
- 🚫 No OpenAI or external API required
- 🧠 Document-based intelligent matching
- 🗂 Session-based conversation persistence
- 🗄 SQLite database storage
- ⚡ Fast and lightweight backend
- 🔒 Secure and production-ready architecture
- 📜 Full conversation history support
- 🆕 New chat session creation

---

## 🏗 Tech Stack

### Frontend
- React.js (Vite)
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- SQLite

### Database
- SQLite (Persistent storage)

---

## 📁 Folder Structure


```text
Weiteredge/
│
├── backend/
│   ├── db/
│   │   ├── init.js
│   │   └── database.js
│   │
│   ├── routes/
│   │   ├── chat.routes.js
│   │   └── session.routes.js
│   │
│   ├── services/
│   │   ├── llm.service.js
│   │   └── docs.service.js
│   │
│   ├── middleware/
│   │   └── error.middleware.js
│   │
│   ├── utils/
│   │   └── similarity.js
│   │
│   ├── docs.json
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── api.js
│       ├── utils.js
│       ├── components/
│       │   ├── Chat.jsx
│       │   ├── Message.jsx
│       │   └── Input.jsx
│       └── styles.css
│
└── README.md
```

