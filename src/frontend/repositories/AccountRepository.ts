import { Account } from '../../model/Account';
import { generateId } from '../utils/idGenerator';

export class AccountRepository {
  private accounts: Map<string, Account> = new Map();
  private currentAccountId: string | null = null;
  
  /**
   * Get all accounts
   */
  getAll(): Map<string, Account> {
    return new Map(this.accounts);
  }
  
  /**
   * Get account by ID
   */
  getById(accountId: string): Account | undefined {
    return this.accounts.get(accountId);
  }
  
  /**
   * Add a new account
   */
  add(account: Account): string {
    const id = generateId('account');
    this.accounts.set(id, account);
    return id;
  }
  
  /**
   * Update an account
   */
  update(accountId: string, account: Account): boolean {
    if (!this.accounts.has(accountId)) {
      return false;
    }
    this.accounts.set(accountId, account);
    return true;
  }
  
  /**
   * Set the current active account
   */
  setCurrentAccount(accountId: string): boolean {
    if (!this.accounts.has(accountId)) {
      return false;
    }
    this.currentAccountId = accountId;
    return true;
  }
  
  /**
   * Get the current active account
   */
  getCurrentAccount(): { id: string; account: Account } | null {
    if (!this.currentAccountId) {
      return null;
    }
    const account = this.accounts.get(this.currentAccountId);
    return account ? { id: this.currentAccountId, account } : null;
  }
}
