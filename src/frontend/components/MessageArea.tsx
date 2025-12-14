import React, { useEffect, useRef, useMemo } from 'react';
import { Post } from '../../model/Post';
import { MessageBubble } from './MessageBubble';
import { DateSeparator } from './DateSeparator';
import { PostRepository } from '../repositories/PostRepository';

interface MessageAreaProps {
  posts: Map<string, Post>;
  postRepo?: PostRepository;
  channelId?: string;
}

export const MessageArea: React.FC<MessageAreaProps> = ({ posts }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Convert Map to sorted array
  const sortedPosts = useMemo(() => {
    return Array.from(posts.values())
      .sort((a, b) =>
        a.publicationTimestamp.getTime() - b.publicationTimestamp.getTime()
      );
  }, [posts]);
  
  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [sortedPosts]);
  
  return (
    <div className="message-area">
      <DateSeparator date="6月4日" />
      {sortedPosts.map((post, index) => (
        <MessageBubble key={index} post={post} />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};

