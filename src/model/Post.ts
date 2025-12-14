import { FileLocator } from './FileLocator';

export class Post {
  constructor(
    public text: string,
    public attachments: FileLocator[],
    public publicationTimestamp: Date = new Date()
  ) {}
}