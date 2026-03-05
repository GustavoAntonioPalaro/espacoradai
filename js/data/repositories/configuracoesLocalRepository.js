import { createLocalStorageStore } from "../storage/localStorageStore.js";

const STORAGE_KEY = "espacoradai_configuracoes_v1";

export function createConfiguracoesLocalRepository(store = createLocalStorageStore()) {
  return {
    async get() {
      return store.read(STORAGE_KEY, {});
    },

    async save(config) {
      store.write(STORAGE_KEY, config);
      return config;
    }
  };
}
