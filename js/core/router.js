function defaultNotFoundPage() {
  return `
    <div class="page">
      <h1>404</h1>
      <div class="card">Pagina nao encontrada.</div>
    </div>
  `;
}

export function createRouter({ routes, outletSelector, linkSelector = "[data-link]", notFoundPage = defaultNotFoundPage }) {
  const outlet = document.querySelector(outletSelector);

  if (!outlet) {
    throw new Error(`Outlet nao encontrado: ${outletSelector}`);
  }

  const routeMap = new Map(routes.map(route => [route.path, route]));

  function setActiveLink(pathname) {
    document.querySelectorAll(linkSelector).forEach(link => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === pathname);
    });
  }

  async function renderCurrentRoute() {
    const pathname = window.location.pathname;
    const route = routeMap.get(pathname);

    if (!route) {
      outlet.innerHTML = notFoundPage();
      setActiveLink(pathname);
      return;
    }

    outlet.innerHTML = route.render();
    setActiveLink(pathname);

    // Contrato de rota: renderiza HTML e, opcionalmente, inicializa eventos/efeitos apos o mount.
    if (typeof route.init === "function") {
      await route.init();
    }
  }

  function navigate(path) {
    history.pushState(null, "", path);
    renderCurrentRoute();
  }

  function bindNavigation() {
    document.addEventListener("click", event => {
      const link = event.target.closest(linkSelector);
      if (!link) {
        return;
      }

      const href = link.getAttribute("href");
      if (!href || href.startsWith("http") || href.startsWith("#")) {
        return;
      }

      event.preventDefault();
      navigate(href);
    });

    window.addEventListener("popstate", renderCurrentRoute);
  }

  return {
    start() {
      bindNavigation();
      renderCurrentRoute();
    },
    navigate
  };
}
