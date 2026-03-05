import { createLocalStorageStore } from "../storage/localStorageStore.js";

const STORAGE_KEY = "espacoradai_consultas_v1";

export function createAgendaLocalRepository(store = createLocalStorageStore()) {
  function readAll() {
    const consultas = store.read(STORAGE_KEY, []);
    return Array.isArray(consultas) ? consultas : [];
  }

  function writeAll(consultas) {
    store.write(STORAGE_KEY, consultas);
  }

  return {
    async getAll() {
      return readAll();
    },

    async create(data) {
      const consultas = readAll();
      const novaConsulta = {
        id: Date.now(),
        ...data
      };

      consultas.push(novaConsulta);
      writeAll(consultas);
      return novaConsulta;
    },

    async updateById(id, changes) {
      const consultas = readAll();
      const target = consultas.find(consulta => consulta.id === id);
      if (!target) {
        return null;
      }

      Object.assign(target, changes);
      writeAll(consultas);
      return target;
    },

    async deleteById(id) {
      const consultas = readAll();
      const filtered = consultas.filter(consulta => consulta.id !== id);
      writeAll(filtered);
    }
  };
}
