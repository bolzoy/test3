import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { MainContent } from './MainContent';
import { ChannelRepository } from '../repositories/ChannelRepository';
import { PostRepository } from '../repositories/PostRepository';
import { AccountRepository } from '../repositories/AccountRepository';
import { initializeMockData } from '../utils/mockData';

export const App: React.FC = () => {
  const [repos] = useState(() => initializeMockData());
  const [selectedChannelId, setSelectedChannelId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [channelListRefreshKey, setChannelListRefreshKey] = useState(0);
  
  // Auto-select first channel on mount
  useEffect(() => {
    const channels = repos.channelRepo.getAll();
    const firstChannelId = Array.from(channels.keys())[0];
    if (firstChannelId) {
      setSelectedChannelId(firstChannelId);
    }
  }, [repos.channelRepo]);
  
  // Callback to refresh channel list order
  const handleChannelUpdate = () => {
    setChannelListRefreshKey(prev => prev + 1);
  };
  
  return (
    <div className="app">
      <Sidebar
        channelRepo={repos.channelRepo}
        postRepo={repos.postRepo}
        accountRepo={repos.accountRepo}
        selectedChannelId={selectedChannelId}
        onSelectChannel={setSelectedChannelId}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        refreshKey={channelListRefreshKey}
      />
      <MainContent
        channelRepo={repos.channelRepo}
        postRepo={repos.postRepo}
        accountRepo={repos.accountRepo}
        selectedChannelId={selectedChannelId}
        onChannelUpdate={handleChannelUpdate}
      />
    </div>
  );
};