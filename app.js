(() => {
  const { papers, notes } = window.SITE_DATA;
  const labels = {
    en: {
      papers: "Papers", notes: "Notes", technical: "Technical notes", language: "Essays in Chinese",
      intro: "Independent mathematical research in high‑dimensional probability, convex geometry, and minimax optimization.",
      read: "View papers", book: "Collected papers (PDF)", edition: "Collected papers · 130 pages · PDF",
      archive: "Research archive", back: "Back to top ↑", source: "GitHub Source & Verifier",
      hint: "Scroll to vary p",
    },
    zh: {
      papers: "论文", notes: "随笔", technical: "技术随笔", language: "中文原文",
      intro: "独立数学研究，聚焦高维概率、凸几何与极小极大优化。",
      read: "浏览论文", book: "论文合集 (PDF)", edition: "论文合集 · 130 页 · PDF",
      archive: "研究与核验代码仓库", back: "返回顶部 ↑", source: "GitHub 源码与核验脚本",
      hint: "滚动页面改变 p",
    },
  };
  const toggle = document.getElementById("lang-toggle");
  const list = document.getElementById("paper-list");
  const essays = document.getElementById("note-list");
  let zh = false;
  try { zh = localStorage.getItem("language") === "zh"; } catch {}

  function render() {
    const t = zh ? labels.zh : labels.en;
    document.documentElement.lang = zh ? "zh-CN" : "en";
    toggle.lang = zh ? "en" : "zh-CN";
    toggle.textContent = zh ? "EN" : "中文";
    document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t[el.dataset.i18n]);
    const open = Array.from(list.querySelectorAll("details"), el => el.open);
    list.innerHTML = papers.map((paper, i) => {
      const text = key => paper[zh ? key + "_zh" : key];
      const pages = zh ? paper.pages.replace("pp.", "页") : paper.pages;
      return `<li><details ${open[i] ? "open" : ""}>
        <summary><span class="num">${paper.num}</span>${text("title")}</summary>
        <div class="abstract">
          <div class="meta">${paper.field.split(" · ")[1]} · ${pages}</div>
          <p>${text("abstract")}</p>
          <p class="verification">${text("verify")}</p>
          <div class="actions">
            <a class="external" href="${paper.pdf}">PDF</a>
            <a class="external" href="${paper.repo}">${t.source}</a>
          </div>
        </div>
      </details></li>`;
    }).join("");
    essays.innerHTML = notes.map(n => `<li>
      <a class="essay" href="${n.href}"><span class="num">${n.num}</span>${zh ? n.title : n.en}</a>
      <p>${zh ? n.desc : n.summary}</p></li>`).join("");
    document.dispatchEvent(new Event("languagechange"));
  }
  toggle.onclick = () => {
    zh = !zh;
    try { localStorage.setItem("language", zh ? "zh" : "en"); } catch {}
    render();
  };
  render();
})();
