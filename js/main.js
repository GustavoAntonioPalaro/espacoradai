import { setupSidebarLogo } from "./core/logo.js";
import { createRouter } from "./core/router.js";
import { createRepositories } from "./data/repositories/index.js";
import { createAgendaPage } from "./features/agenda/page.js";
import { createConfiguracoesPage } from "./features/configuracoes/page.js";
import { renderDashboardPage } from "./features/dashboard/page.js";
import { createPacientesPage } from "./features/pacientes/page.js";
import { renderProntuariosPage } from "./features/prontuarios/page.js";
import { renderRelatoriosPage } from "./features/relatorios/page.js";

function bootstrap() {
  const repositories = createRepositories();

  // Importante: cada feature recebe dependencias por injecao.
  // Quando o backend estiver pronto, basta trocar os repositories em /data/repositories.
  const pacientesPage = createPacientesPage({ pacientesRepository: repositories.pacientes });
  const agendaPage = createAgendaPage({ agendaRepository: repositories.agenda });
  const configuracoesPage = createConfiguracoesPage({ configuracoesRepository: repositories.configuracoes });

  const router = createRouter({
    outletSelector: "#app",
    routes: [
      { path: "/", render: renderDashboardPage },
      { path: "/pacientes", render: pacientesPage.render, init: pacientesPage.init },
      { path: "/agenda", render: agendaPage.render, init: agendaPage.init },
      { path: "/prontuarios", render: renderProntuariosPage },
      { path: "/relatorios", render: renderRelatoriosPage },
      { path: "/configuracoes", render: configuracoesPage.render, init: configuracoesPage.init }
    ]
  });

  setupSidebarLogo();
  router.start();
}

document.addEventListener("DOMContentLoaded", bootstrap);
