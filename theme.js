(() => {
  const root = document.documentElement;
  try {
    if (localStorage.getItem("ink") === "dark") root.dataset.theme = "dark";
  } catch { /* Storage is optional. */ }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme-toggle");
    function label() {
      const dark = root.dataset.theme === "dark";
      const zh = root.lang.startsWith("zh");
      button.textContent = dark ? (zh ? "浅色" : "Light") : (zh ? "深色" : "Dark");
    }
    label();
    document.addEventListener("languagechange", label);
    button.onclick = () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("ink", root.dataset.theme); } catch {}
      label();
      document.dispatchEvent(new Event("themechange"));
    };
  });
})();
