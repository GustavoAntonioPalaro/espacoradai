const routes = {
    "/": dashboardPage,
    "/pacientes": pacientesPage,
    "/agenda": agendaPage,
    "/prontuarios": prontuariosPage,
    "/relatorios": relatoriosPage,
    "/configuracoes": configuracoesPage
};

const pageInits = {
    "/agenda": initAgenda,
    "/pacientes": initPacientes,
    "/configuracoes": initConfiguracoes
};

function router() {
    const path = window.location.pathname;
    const app = document.getElementById("app");

    const page = routes[path] || notFoundPage;
    app.innerHTML = page();

    document.querySelectorAll(".nav a").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === path) {
            link.classList.add("active");
        }
    });

    if (pageInits[path]) {
        pageInits[path]();
    }
}

function notFoundPage() {
    return `
    <div class="page">
      <h1>404</h1>
      <div class="card">Página não encontrada.</div>
    </div>
  `;
}
