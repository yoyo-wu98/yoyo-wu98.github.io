(() => {
  const data = window.SITE_DATA;
  if (!data) return;

  const paperList = document.getElementById("paper-list");
  const noteList = document.getElementById("note-list");
  const langToggle = document.getElementById("lang-toggle");
  let lang = "en";
  const openSet = new Set(["01"]);

  function renderPapers() {
    if (!paperList) return;
    const t = data.i18n[lang];
    paperList.innerHTML = "";

    data.papers.forEach((p) => {
      const isOpen = openSet.has(p.num);
      const li = document.createElement("li");
      li.className = "paper-item" + (isOpen ? " is-open" : "");

      const title = lang === "zh" ? p.title_zh : p.title;
      const abstract = lang === "zh" ? p.abstract_zh : p.abstract;
      const verify = lang === "zh" ? p.verify_zh : p.verify;

      li.innerHTML = `
        <button type="button" class="paper-trigger" aria-expanded="${isOpen}">
          <span class="paper-num">${p.num}</span>
          <span class="paper-title">${title}</span>
          <span class="paper-toggle">${isOpen ? t.toggle_open : t.toggle_closed}</span>
        </button>
        <div class="paper-meta-row">
          <span>${p.field}</span>
          <span>${p.pages}</span>
        </div>
        <div class="paper-expand">
          <div class="paper-expand-inner">
            <p class="paper-abstract">${abstract}</p>
            <p class="paper-verify">${verify}</p>
            <div class="paper-links">
              <a href="${p.pdf}" target="_blank" rel="noopener">${t.btn_pdf}</a>
              <a href="${p.repo}" target="_blank" rel="noopener">${t.btn_repo}</a>
            </div>
          </div>
        </div>
      `;

      const btn = li.querySelector(".paper-trigger");
      btn.addEventListener("click", () => {
        if (openSet.has(p.num)) openSet.delete(p.num);
        else openSet.add(p.num);
        const nowOpen = openSet.has(p.num);
        li.classList.toggle("is-open", nowOpen);
        btn.setAttribute("aria-expanded", String(nowOpen));
        btn.querySelector(".paper-toggle").textContent = nowOpen ? t.toggle_open : t.toggle_closed;
      });

      paperList.appendChild(li);
    });
  }

  function renderNotes() {
    if (!noteList) return;
    noteList.innerHTML = "";
    data.notes.forEach((n) => {
      const li = document.createElement("li");
      li.className = "note-item";
      li.innerHTML = `
        <div class="note-row">
          <span class="paper-num">${n.num}</span>
          <a class="note-link" href="${n.href}">${n.title}</a>
        </div>
        <p class="note-desc">${n.desc}</p>
      `;
      noteList.appendChild(li);
    });
  }

  function applyI18n() {
    const t = data.i18n[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });
    if (langToggle) langToggle.textContent = t.lang_btn;
    renderPapers();
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      lang = lang === "en" ? "zh" : "en";
      applyI18n();
    });
  }

  renderNotes();
  applyI18n();
})();
