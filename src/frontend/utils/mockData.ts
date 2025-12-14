import { Channel } from '../../model/Channel';
import { Post } from '../../model/Post';
import { Account } from '../../model/Account';
import { FileLocator } from '../../model/FileLocator';
import { ChannelRepository } from '../repositories/ChannelRepository';
import { PostRepository } from '../repositories/PostRepository';
import { AccountRepository } from '../repositories/AccountRepository';

/**
 * Initialize repositories with mock data for demonstration
 */
export function initializeMockData(): {
  channelRepo: ChannelRepository;
  postRepo: PostRepository;
  accountRepo: AccountRepository;
} {
  const channelRepo = new ChannelRepository();
  const postRepo = new PostRepository();
  const accountRepo = new AccountRepository();
  
  // Create mock FileLocators for avatars/logos
  const wikipediaLogo = new FileLocator(
    'wikipedia-logo.svg',
    'https://upload.wikimedia.org/wikipedia/en/8/80/Wikipedia-logo-v2.svg',
    'image/svg+xml',
    15000
  );

  const archLogo = new FileLocator(
    'arch-logo.svg',
    'https://upload.wikimedia.org/wikipedia/commons/a/a5/Archlinux-icon-crystal-64.svg',
    'image/svg+xml',
    12000
  );

  const githubLogo = new FileLocator(
    'github-mark.png',
    'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
    'image/png',
    25000
  );
  
  // Create mock channels
  const channels = [
    new Channel(
      '#archlinux-cn-off...',
      'ArchLinux Chinese Community',
      archLogo
    ),
    new Channel(
      '+六夜の日本語教室',
      'Japanese Language Learning',
      wikipediaLogo
    ),
    new Channel(
      '水群',
      'General Chat',
      githubLogo
    ),
    new Channel(
      'AOSC 托腮群及招...',
      'AOSC Community',
      archLogo
    ),
    new Channel(
      'FFW',
      'Friday Fun Weekly',
      wikipediaLogo
    ),
    new Channel(
      '#linuxba',
      'Linux Bar Community',
      githubLogo
    ),
  ];
  
  // Add channels and store their IDs
  const channelIds: string[] = [];
  channels.forEach(channel => {
    const id = channelRepo.add(channel);
    channelIds.push(id);
  });
  
  // Create mock attachments
  const sampleImage = new FileLocator(
    'sample-image.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Image_created_with_a_mobile_phone.png/640px-Image_created_with_a_mobile_phone.png',
    'image/png',
    450000
  );

  const samplePdf = new FileLocator(
    'dummy.pdf',
    'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    'application/pdf',
    13000
  );

  // Create mock posts for first channel (Telegram system message)
  const systemPost = new Post(
    'If you didn\'t request this code by trying to log in on another device, simply ignore this message.\n\nDevice: PC 64bit on Linux KDE\nIP: 133.1.243.7 (Osaka, Japan)\n\nYou can press \'Disconnect\' to disconnect comments.app.',
    [],
    new Date('2025-12-17T10:15:00.000Z')
  );
  
  postRepo.add(channelIds[0], systemPost);

  // Add more posts with attachments
  const imagePost = new Post(
    'Check out this photo I took!',
    [sampleImage],
    new Date('2025-12-17T12:30:00.000Z')
  );
  postRepo.add(channelIds[0], imagePost);

  const pdfPost = new Post(
    'Here is the documentation you asked for.',
    [samplePdf],
    new Date('2025-12-17T14:45:00.000Z')
  );
  postRepo.add(channelIds[0], pdfPost);

  const mixedPost = new Post(
    'Here are the files.',
    [sampleImage, samplePdf],
    new Date('2025-12-17T16:20:00.000Z')
  );
  postRepo.add(channelIds[1], mixedPost);
  
  // Create mock account
  const account = new Account(
    'Test User',
    [channelIds[0]], // Owned channels
    channelIds       // Subscribed to all channels
  );
  
  const accountId = accountRepo.add(account);
  accountRepo.setCurrentAccount(accountId);
  
  return { channelRepo, postRepo, accountRepo };
}
