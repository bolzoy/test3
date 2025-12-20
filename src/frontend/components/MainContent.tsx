import React, { useState } from 'react';
import { ChatHeader } from './ChatHeader';
import { MessageArea } from './MessageArea';
import { MessageInput } from './MessageInput';
import { ChannelRepository } from '../repositories/ChannelRepository';
import { PostRepository } from '../repositories/PostRepository';
import { Post } from '../../model/Post';
import { FileLocator } from '../../model/FileLocator';

interface MainContentProps {
  channelRepo: ChannelRepository;
  postRepo: PostRepository;
  selectedChannelId: string | null;
  onChannelUpdate?: () => void;
}

export const MainContent: React.FC<MainContentProps> = ({
  channelRepo,
  postRepo,
  selectedChannelId,
  onChannelUpdate,
}) => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSendMessage = (text: string, attachments: FileLocator[]) => {
    if (!selectedChannelId) return;
    
    // Create new post with attachments
    const newPost = new Post(text, attachments, new Date());
    
    // Add to repository
    postRepo.add(selectedChannelId, newPost);
    
    // Trigger re-render
    setRefreshKey(prev => prev + 1);
    
    // Notify App that channel list should refresh
    onChannelUpdate?.();
  };

  if (!selectedChannelId) {
    return (
      <div className="main-content">
        <div className="no-channel-selected">
          Select a channel to view messages
        </div>
      </div>
    );
  }
  
  const channel = channelRepo.getById(selectedChannelId);
  const posts = postRepo.getByChannelId(selectedChannelId);
  
  if (!channel) {
    return (
      <div className="main-content">
        <div className="no-channel-selected">Channel not found</div>
      </div>
    );
  }
  
  return (
    <div className="main-content">
      <ChatHeader channel={channel} />
      <MessageArea
        posts={posts}
        postRepo={postRepo}
        channelId={selectedChannelId}
        key={refreshKey} // Force re-mount on new messages
      />
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
};