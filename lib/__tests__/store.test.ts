import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createPersistentStore, createStore } from '@/lib/store';

const KEY = 'test';

function parseNumber(value: unknown) {
  return typeof value === 'number' ? value : 0;
}

describe('createStore', () => {
  it('notifies who is listening and stops after unsubscribing', () => {
    const store = createStore(0);
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);

    store.set(1);
    unsubscribe();
    store.set(2);

    expect(listener).toHaveBeenCalledTimes(1);
    expect(store.get()).toBe(2);
    expect(store.getServer()).toBe(0);
  });
});

describe('createPersistentStore', () => {
  const saved = new Map<string, string>();

  beforeEach(() => {
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (key: string) => saved.get(key) ?? null,
        setItem: (key: string, value: string) => saved.set(key, value),
      },
    });
  });

  afterEach(() => {
    saved.clear();
    vi.unstubAllGlobals();
  });

  it('starts from the saved value and saves changes', () => {
    saved.set(KEY, '7');
    const store = createPersistentStore(KEY, 0, parseNumber);
    expect(store.get()).toBe(7);

    store.set(8);
    expect(saved.get(KEY)).toBe('8');
  });

  it('uses the initial value when the saved text is broken', () => {
    saved.set(KEY, '{broken');
    expect(createPersistentStore(KEY, 0, parseNumber).get()).toBe(0);
  });

  it('keeps working in memory when the browser blocks storage', () => {
    vi.stubGlobal('window', {});
    const store = createPersistentStore(KEY, 0, parseNumber);
    store.set(3);
    expect(store.get()).toBe(3);
  });
});
