export function setupSidebarLogo() {
  const sidebarLogo = document.getElementById("sidebar-logo");
  if (!sidebarLogo) {
    return;
  }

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
