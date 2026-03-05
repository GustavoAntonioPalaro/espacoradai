import { createLocalStorageStore } from "../storage/localStorageStore.js";

const STORAGE_KEY = "espacoradai_pacientes_v1";

const defaultPacientes = [
  {
    id: 1,
    nome: "Joao Silva",
    data: "2015-03-12",
    responsavel: "Maria Silva",
    convenio: "Unimed",
    status: "Ativo"
  },
  {
    id: 2,
    nome: "Ana Souza",
    data: "2018-11-08",
    responsavel: "Carlos Souza",
    convenio: "Particular",
    status: "Ativo"
  }
];

export function createPacientesLocalRepository(store = createLocalStorageStore()) {
  function readAll() {
    const pacientes = store.read(STORAGE_KEY, null);
    if (!Array.isArray(pacientes)) {
      // Seed local para manter app funcional sem backend e sem tela vazia no primeiro acesso.
      store.write(STORAGE_KEY, defaultPacientes);
      return [...defaultPacientes];
    }

    return pacientes;
  }

  function writeAll(pacientes) {
    store.write(STORAGE_KEY, pacientes);
  }

  function getNextId(pacientes) {
    return pacientes.reduce((max, current) => Math.max(max, Number(current.id) || 0), 0) + 1;
  }

  return {
    async getAll() {
      return readAll();
    },

    async create(data) {
      const pacientes = readAll();
      const novoPaciente = {
        id: getNextId(pacientes),
        status: "Ativo",
        ...data
      };

      pacientes.push(novoPaciente);
      writeAll(pacientes);
      return novoPaciente;
    },

    async updateById(id, changes) {
      const pacientes = readAll();
      const target = pacientes.find(paciente => paciente.id === id);
      if (!target) {
        return null;
      }

      Object.assign(target, changes);
      writeAll(pacientes);
      return target;
    }
  };
}
