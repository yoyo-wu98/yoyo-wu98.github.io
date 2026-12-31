(() => {
  const root = document.documentElement;
  try {
    if (localStorage.getItem("ink") === "dark") root.dataset.theme = "dark";
  } catch { /* Storage is optional. */ }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme-toggle");
    const brand = document.querySelector(".bar .brand");
    const brandHref = brand?.getAttribute("href") || "";
    const isHome = !brandHref || brandHref === "#top" || brandHref === "#";
    const nav = document.createElement("nav");
    nav.id = "quick-nav";
    nav.className = "quick-nav";
    nav.hidden = true;
    const home = document.createElement("a");
    if (!isHome) {
      home.className = "qn-home";
      home.setAttribute("href", brandHref);
      nav.append(home);
    }
    const top = document.createElement("button");
    top.type = "button";
    top.className = "qn-top";
    top.onclick = () => window.scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
    nav.append(top);
    document.body.append(nav);
    const syncScroll = () => { nav.hidden = window.scrollY <= 180; };
    window.addEventListener("scroll", syncScroll, { passive: true });
    syncScroll();

    function label() {
      const dark = root.dataset.theme === "dark";
      const zh = root.lang.startsWith("zh");
      button.textContent = dark ? (zh ? "浅色" : "Light") : (zh ? "深色" : "Dark");
      nav.setAttribute("aria-label", zh ? "快捷导航" : "Quick navigation");
      if (!isHome) home.textContent = zh ? "← 回首页" : "← Home";
      top.textContent = zh ? (isHome ? "↑ 回首页顶部" : "↑ 顶部") : "↑ Top";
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
