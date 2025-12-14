import { Post } from '../../model/Post';
import { generateId } from '../utils/idGenerator';

export class PostRepository {
  // Map: channelId -> Map(postId -> Post)
  private postsByChannel: Map<string, Map<string, Post>> = new Map();
  
  /**
   * Get all posts for a specific channel
   */
  getByChannelId(channelId: string): Map<string, Post> {
    const posts = this.postsByChannel.get(channelId);
    return posts ? new Map(posts) : new Map();
  }

  /**
   * Get all posts for a specific channel sorted by timestamp
   * @param channelId The channel ID
   * @param sortOrder 'asc' for oldest first, 'desc' for newest first (default)
   */
  getByChannelIdSorted(channelId: string, sortOrder: 'asc' | 'desc' = 'desc'): Post[] {
    const posts = this.postsByChannel.get(channelId);
    if (!posts) return [];
    
    return Array.from(posts.values())
      .sort((a, b) => {
        const timeA = a.publicationTimestamp.getTime();
        const timeB = b.publicationTimestamp.getTime();
        return sortOrder === 'asc' ? timeA - timeB : timeB - timeA;
      });
  }

  /**
   * Get posts for a channel filtered by date range
   * @param channelId The channel ID
   * @param startDate Start date (inclusive)
   * @param endDate End date (inclusive)
   * @param sortOrder 'asc' for oldest first, 'desc' for newest first (default)
   */
  getByDateRange(
    channelId: string,
    startDate: Date,
    endDate: Date,
    sortOrder: 'asc' | 'desc' = 'desc'
  ): Post[] {
    const posts = this.postsByChannel.get(channelId);
    if (!posts) return [];
    
    return Array.from(posts.values())
      .filter(post => {
        const postTime = post.publicationTimestamp.getTime();
        return postTime >= startDate.getTime() && postTime <= endDate.getTime();
      })
      .sort((a, b) => {
        const timeA = a.publicationTimestamp.getTime();
        const timeB = b.publicationTimestamp.getTime();
        return sortOrder === 'asc' ? timeA - timeB : timeB - timeA;
      });
  }

  /**
   * Get the most recent post for a channel
   * @param channelId The channel ID
   */
  getMostRecentPost(channelId: string): Post | undefined {
    const posts = this.postsByChannel.get(channelId);
    if (!posts || posts.size === 0) return undefined;
    
    return Array.from(posts.values())
      .reduce((latest, current) =>
        current.publicationTimestamp > latest.publicationTimestamp ? current : latest
      );
  }

  /**
   * Get the oldest post for a channel
   * @param channelId The channel ID
   */
  getOldestPost(channelId: string): Post | undefined {
    const posts = this.postsByChannel.get(channelId);
    if (!posts || posts.size === 0) return undefined;
    
    return Array.from(posts.values())
      .reduce((oldest, current) =>
        current.publicationTimestamp < oldest.publicationTimestamp ? current : oldest
      );
  }
  
  /**
   * Get a specific post by channel and post ID
   */
  getById(channelId: string, postId: string): Post | undefined {
    const channelPosts = this.postsByChannel.get(channelId);
    return channelPosts?.get(postId);
  }
  
  /**
   * Add a post to a channel
   */
  add(channelId: string, post: Post): string {
    if (!this.postsByChannel.has(channelId)) {
      this.postsByChannel.set(channelId, new Map());
    }
    
    const postId = generateId('post');
    this.postsByChannel.get(channelId)!.set(postId, post);
    return postId;
  }
  
  /**
   * Update a post
   */
  update(channelId: string, postId: string, post: Post): boolean {
    const channelPosts = this.postsByChannel.get(channelId);
    if (!channelPosts || !channelPosts.has(postId)) {
      return false;
    }
    channelPosts.set(postId, post);
    return true;
  }
  
  /**
   * Delete a post
   */
  delete(channelId: string, postId: string): boolean {
    const channelPosts = this.postsByChannel.get(channelId);
    return channelPosts?.delete(postId) ?? false;
  }
  
  /**
   * Get post count for a channel
   */
  getPostCount(channelId: string): number {
    return this.postsByChannel.get(channelId)?.size ?? 0;
  }
}
