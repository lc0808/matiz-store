export type Store<T> = {
  get: () => T;
  getServer: () => T;
  set: (value: T) => void;
  subscribe: (listener: () => void) => () => void;
};

/**
 * Cria um estado compartilhado em memória, para usar com
 * `useSyncExternalStore`. `load` busca o valor inicial na primeira leitura.
 */
export function createStore<T>(initial: T, load?: () => T): Store<T> {
  const listeners = new Set<() => void>();
  let value = initial;
  let isLoaded = load === undefined;

  return {
    get: () => {
      if (!isLoaded && load) {
        isLoaded = true;
        value = load();
      }
      return value;
    },
    getServer: () => initial,
    set: next => {
      isLoaded = true;
      value = next;
      listeners.forEach(listener => listener());
    },
    subscribe: listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/**
 * Cria um estado salvo no navegador e sincronizado entre abas. `parse` valida o
 * que estava salvo.
 */
export function createPersistentStore<T>(
  key: string,
  initial: T,
  parse: (value: unknown) => T
): Store<T> {
  function read() {
    try {
      const saved = window.localStorage.getItem(key);
      return saved === null ? initial : parse(JSON.parse(saved));
    } catch {
      return initial;
    }
  }

  function write(value: T) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      return;
    }
  }

  const store = createStore(initial, read);

  return {
    ...store,
    set: value => {
      write(value);
      store.set(value);
    },
    subscribe: listener => {
      function syncTabs(event: StorageEvent) {
        if (event.key === key || event.key === null) store.set(read());
      }

      const unsubscribe = store.subscribe(listener);
      window.addEventListener('storage', syncTabs);
      return () => {
        unsubscribe();
        window.removeEventListener('storage', syncTabs);
      };
    },
  };
}
