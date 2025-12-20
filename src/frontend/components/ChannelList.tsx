import React, { useMemo } from 'react';
import { ChannelItem } from './ChannelItem';
import { ChannelRepository } from '../repositories/ChannelRepository';
import { PostRepository } from '../repositories/PostRepository';
import { AccountRepository } from '../repositories/AccountRepository';

interface ChannelListProps {
  channelRepo: ChannelRepository;
  postRepo: PostRepository;
  accountRepo: AccountRepository;
  selectedChannelId: string | null;
  onSelectChannel: (channelId: string) => void;
  searchQuery: string;
}

export const ChannelList: React.FC<ChannelListProps> = ({
  channelRepo,
  postRepo,
  accountRepo,
  selectedChannelId,
  onSelectChannel,
  searchQuery,
}) => {
  const channels = useMemo(() => {
    if (searchQuery.trim()) {
      return channelRepo.search(searchQuery);
    }
    return channelRepo.getAll();
  }, [channelRepo, searchQuery]);
  
  const currentAccount = accountRepo.getCurrentAccount()?.account;
  
  // Sort channels by most recent post
  const sortedChannels = useMemo(() => {
    const channelEntries = Array.from(channels.entries());
    
    return channelEntries.sort(([idA], [idB]) => {
      const lastPostA = postRepo.getMostRecentPost(idA);
      const lastPostB = postRepo.getMostRecentPost(idB);
      
      // Channels with posts come before those without
      if (!lastPostA && !lastPostB) return 0;
      if (!lastPostA) return 1;
      if (!lastPostB) return -1;
      
      // Sort by timestamp descending (newest first)
      return lastPostB.publicationTimestamp.getTime() -
             lastPostA.publicationTimestamp.getTime();
    });
  }, [channels, postRepo]);
  
  return (
    <div className="channel-list">
      {sortedChannels.map(([id, channel]) => {
        const postCount = postRepo.getPostCount(id);
        const lastPost = postRepo.getMostRecentPost(id);
        const isOwned = currentAccount?.ownedChannelIds.includes(id) ?? false;
         
        return (
          <ChannelItem
            key={id}
            channelId={id}
            channel={channel}
            isSelected={id === selectedChannelId}
            onClick={() => onSelectChannel(id)}
            unreadCount={postCount}
            lastMessage={lastPost?.text.substring(0, 50)}
            lastMessageTimestamp={lastPost?.publicationTimestamp}
            isOwned={isOwned}
          />
        );
      })}
    </div>
  );
};
