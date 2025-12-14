export class Account {
  constructor(
    public name: string,
    public ownedChannelIds: string[],
    public subscribedChannelIds: string[]
  ) {}
}