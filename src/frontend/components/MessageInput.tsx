import React, { useState } from 'react';

interface MessageInputProps {
  onSendMessage: (text: string) => void;
}

export const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage }) => {
  const [text, setText] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSendMessage(text);
      setText('');
    }
  };
  
  return (
    <form className="message-input" onSubmit={handleSubmit}>
      <button type="button" className="icon-button" aria-label="Attach">📎</button>
      <input
        type="text"
        placeholder="输入消息..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="input-field"
      />
      <button type="button" className="icon-button" aria-label="Emoji">😊</button>
      <button type="button" className="icon-button" aria-label="Voice">🎤</button>
      <button type="submit" className="icon-button" aria-label="Send">✉️</button>
    </form>
  );
};
