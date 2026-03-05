export function createLocalStorageStore(storage = window.localStorage) {
  return {
    read(key, fallback = null) {
      try {
        const raw = storage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (error) {
        return fallback;
      }
    },
    write(key, value) {
      storage.setItem(key, JSON.stringify(value));
    }
  };
}
