import React from 'react';
import { Channel } from '../../model/Channel';
import { formatTime } from '../utils/dateFormatter';

interface ChannelItemProps {
  channelId: string;
  channel: Channel;
  isSelected: boolean;
  onClick: () => void;
  unreadCount?: number;
  lastMessage?: string;
  lastMessageTimestamp?: Date;
  isOwned?: boolean;
}

export const ChannelItem: React.FC<ChannelItemProps> = ({
  channel,
  isSelected,
  onClick,
  unreadCount = 0,
  lastMessage,
  lastMessageTimestamp,
  isOwned = false,
}) => {
  return (
    <div
      className={`channel-item ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <div className="channel-avatar">
        <img src={channel.logo.url} alt={channel.name} />
      </div>
      <div className="channel-info">
        <div className="channel-header">
          <span className="channel-name">
            {channel.name}
          </span>
          {isOwned && <span className="owner-badge">🔑</span>}
          <span className="channel-time">
            {lastMessageTimestamp ? formatTime(lastMessageTimestamp) : '11:27'}
          </span>
        </div>
        <div className="channel-preview">
          <span className="preview-text">{lastMessage || channel.details}</span>
          {unreadCount > 0 && (
            <span className="unread-badge">{unreadCount}</span>
          )}
        </div>
      </div>
    </div>
  );
};
