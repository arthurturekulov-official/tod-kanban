import { vi } from 'vitest';

const store = new Map();

const localStorageMock = {
  getItem: vi.fn((key) => (store.has(key) ? store.get(key) : null)),
  setItem: vi.fn((key, value) => {
    store.set(key, String(value));
  }),
  removeItem: vi.fn((key) => {
    store.delete(key);
  }),
  clear: vi.fn(() => {
    store.clear();
  }),
};

vi.stubGlobal('localStorage', localStorageMock);