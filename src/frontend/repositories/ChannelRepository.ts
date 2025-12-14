import { Channel } from '../../model/Channel';
import { generateId } from '../utils/idGenerator';

export class ChannelRepository {
  private channels: Map<string, Channel> = new Map();
  
  /**
   * Get all channels with their IDs
   */
  getAll(): Map<string, Channel> {
    return new Map(this.channels);
  }
  
  /**
   * Get channel by ID
   */
  getById(channelId: string): Channel | undefined {
    return this.channels.get(channelId);
  }
  
  /**
   * Add a new channel and return its generated ID
   */
  add(channel: Channel): string {
    const id = generateId('channel');
    this.channels.set(id, channel);
    return id;
  }
  
  /**
   * Update an existing channel
   */
  update(channelId: string, channel: Channel): boolean {
    if (!this.channels.has(channelId)) {
      return false;
    }
    this.channels.set(channelId, channel);
    return true;
  }
  
  /**
   * Delete a channel
   */
  delete(channelId: string): boolean {
    return this.channels.delete(channelId);
  }
  
  /**
   * Search channels by name
   */
  search(query: string): Map<string, Channel> {
    const results = new Map<string, Channel>();
    const lowerQuery = query.toLowerCase();
    
    this.channels.forEach((channel, id) => {
      if (channel.name.toLowerCase().includes(lowerQuery) ||
          channel.details.toLowerCase().includes(lowerQuery)) {
        results.set(id, channel);
      }
    });
    
    return results;
  }
}
