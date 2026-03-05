import { APP_CONFIG } from "../../core/config.js";
import { createAgendaLocalRepository } from "./agendaLocalRepository.js";
import { createConfiguracoesLocalRepository } from "./configuracoesLocalRepository.js";
import { createPacientesLocalRepository } from "./pacientesLocalRepository.js";

// Ponto unico para troca de fonte de dados: localStorage hoje, API no backend.
export function createRepositories() {
  if (APP_CONFIG.dataSource === "local") {
    return {
      pacientes: createPacientesLocalRepository(),
      agenda: createAgendaLocalRepository(),
      configuracoes: createConfiguracoesLocalRepository()
    };
  }

  throw new Error(`Fonte de dados nao suportada: ${APP_CONFIG.dataSource}`);
}
