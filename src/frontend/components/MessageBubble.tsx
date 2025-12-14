import React from 'react';
import { Post } from '../../model/Post';

interface MessageBubbleProps {
  post: Post;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ post }) => {
  // Format the timestamp to display hours:minutes
  const formatTime = (date: Date): string => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  return (
    <div className="message-bubble">
      <div className="message-content">
        <p className="message-text">{post.text}</p>
        {post.attachments.length > 0 && (
          <div className="message-attachments">
            {post.attachments.map((attachment, index) => (
              <div key={index} className="attachment">
                <img src={attachment.url} alt={attachment.name} />
              </div>
            ))}
          </div>
        )}
      </div>
      <span className="message-time">{formatTime(post.publicationTimestamp)}</span>
    </div>
  );
};
