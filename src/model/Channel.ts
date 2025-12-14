import { FileLocator } from './FileLocator';

export class Channel {
  constructor(
    public name: string,
    public details: string,
    public logo: FileLocator,
  ) {}
}