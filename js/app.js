const sidebarLogo = document.getElementById("sidebar-logo");
if (sidebarLogo) {
    const logoSvgPath = window.location.protocol === "file:"
        ? "assets/logo.svg"
        : "/assets/logo.svg";
    const logoPngFallback = window.location.protocol === "file:"
        ? "assets/logo-radai.png"
        : "/assets/logo-radai.png";

    sidebarLogo.src = logoSvgPath;
    sidebarLogo.onerror = () => {
        sidebarLogo.onerror = null;
        sidebarLogo.src = logoPngFallback;
    };

}

document.addEventListener("click", e => {
    if (e.target.matches("[data-link]")) {
        e.preventDefault();
        history.pushState(null, null, e.target.href);
        router();
    }
});

window.addEventListener("popstate", router);
document.addEventListener("DOMContentLoaded", router);
