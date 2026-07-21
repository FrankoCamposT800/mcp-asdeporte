import { AsyncLocalStorage } from 'async_hooks';

const storage = new AsyncLocalStorage<string>();

/** Bind correlation id for the current request async context (Express/Nest). */
export function setCorrelationId(correlationId: string): void {
  storage.enterWith(correlationId);
}

export function getCorrelationId(): string | undefined {
  return storage.getStore();
}
