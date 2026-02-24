import React, { useEffect, useState } from 'react';
import Chat from './components/Chat';
import { createNewSessionId, loadOrCreateSessionId } from './utils';

function App() {
  const [sessionId, setSessionId] = useState(null);

  useEffect(() => {
    const id = loadOrCreateSessionId();
    setSessionId(id);
  }, []);

  const handleNewChat = () => {
    const newId = createNewSessionId();
    setSessionId(newId);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>AI Support Assistant</h1>
          <p className="subtitle">Document-grounded support chat</p>
        </div>
        <button className="new-chat-button" onClick={handleNewChat}>
          New Chat
        </button>
      </header>

      <main className="chat-container">
        {sessionId && <Chat sessionId={sessionId} />}
      </main>
    </div>
  );
}

export default App;

