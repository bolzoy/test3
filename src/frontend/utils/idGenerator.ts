/**
 * Generates unique runtime IDs for model instances
 * IDs are managed externally and not stored in model classes
 */

let idCounter = 0;

export function generateId(prefix = 'id'): string {
  idCounter++;
  return `${prefix}-${idCounter}-${Date.now()}`;
}

export function resetIdCounter(): void {
  idCounter = 0;
}
