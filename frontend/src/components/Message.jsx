import React from 'react';
import { formatTimestamp } from '../utils';

function Message({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`message-row ${isUser ? 'message-user' : 'message-assistant'}`}>
      <div className="message-bubble">
        <div className="message-meta">
          <span className="message-role">{isUser ? 'You' : 'Assistant'}</span>
          <span className="message-time">{formatTimestamp(message.created_at)}</span>
        </div>
        <div className="message-content">{message.content}</div>
      </div>
    </div>
  );
}

export default Message;

