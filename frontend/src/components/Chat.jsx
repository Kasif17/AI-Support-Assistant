import React, { useEffect, useRef, useState } from 'react';
import { fetchConversation, sendChatMessage } from '../api';
import Message from './Message';
import Input from './Input';

function Chat({ sessionId }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!sessionId) return;
    const load = async () => {
      try {
        setError('');
        const data = await fetchConversation(sessionId);
        setMessages(data.messages || []);
      } catch (e) {
        setError('Failed to load previous conversation.');
      }
    };
    load();
  }, [sessionId]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || !sessionId || loading) return;
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input.trim(),
      created_at: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setError('');

    try {
      const data = await sendChatMessage(sessionId, userMessage.content);
      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: data.reply,
        created_at: new Date().toISOString()
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (e) {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <div className="messages-container">
        {messages.map((msg) => (
          <Message key={msg.id} message={msg} />
        ))}
        {loading && (
          <div className="message-row message-assistant">
            <div className="message-bubble">
              <div className="message-meta">
                <span className="message-role">Assistant</span>
                <span className="message-time">Typing...</span>
              </div>
              <div className="message-content">Thinking…</div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {error && <div className="error-banner">{error}</div>}

      <Input
        value={input}
        onChange={setInput}
        onSend={handleSend}
        disabled={loading}
        onKeyDown={handleKeyDown}
      />
    </>
  );
}

export default Chat;

