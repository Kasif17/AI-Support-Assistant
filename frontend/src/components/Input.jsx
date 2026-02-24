import React from 'react';

function Input({ value, onChange, onSend, disabled, onKeyDown }) {
  return (
    <div className="input-container">
      <textarea
        className="chat-input"
        placeholder="Ask a question about the docs..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        rows={3}
        disabled={disabled}
      />
      <button className="send-button" onClick={onSend} disabled={disabled || !value.trim()}>
        {disabled ? 'Sending...' : 'Send'}
      </button>
    </div>
  );
}

export default Input;

