import React from 'react';
import { Channel } from '../../model/Channel';

interface ChatHeaderProps {
  channel: Channel;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ channel }) => {
  return (
    <div className="chat-header">
      <div className="header-info">
        <h2 className="channel-title">{channel.name}</h2>
        <p className="channel-subtitle">{channel.details}</p>
      </div>
      <div className="header-actions">
        <button className="icon-button" aria-label="Search">🔍</button>
        <button className="icon-button" aria-label="Info">ℹ️</button>
        <button className="icon-button" aria-label="More">⋮</button>
      </div>
    </div>
  );
};