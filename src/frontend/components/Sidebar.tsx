import React from 'react';
import { SearchBar } from './SearchBar';
import { ChannelList } from './ChannelList';
import { ChannelRepository } from '../repositories/ChannelRepository';
import { PostRepository } from '../repositories/PostRepository';
import { AccountRepository } from '../repositories/AccountRepository';

interface SidebarProps {
  channelRepo: ChannelRepository;
  postRepo: PostRepository;
  accountRepo: AccountRepository;
  selectedChannelId: string | null;
  onSelectChannel: (channelId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  refreshKey?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  channelRepo,
  postRepo,
  accountRepo,
  selectedChannelId,
  onSelectChannel,
  searchQuery,
  onSearchChange,
  refreshKey,
}) => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <button className="menu-button" aria-label="Menu">
          <span className="menu-icon">☰</span>
        </button>
        <SearchBar value={searchQuery} onChange={onSearchChange} />
      </div>
      <ChannelList
        channelRepo={channelRepo}
        postRepo={postRepo}
        accountRepo={accountRepo}
        selectedChannelId={selectedChannelId}
        onSelectChannel={onSelectChannel}
        searchQuery={searchQuery}
        key={refreshKey} // Force re-render on new messages
      />
    </div>
  );
};