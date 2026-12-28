(() => {
  const { papers, notes, author } = window.SITE_DATA;
  const labels = {
    en: {
      papers: "Papers", notes: "Notes", technical: "Technical notes", language: "Essays in Chinese",
      intro: "Independent mathematical research in high‑dimensional probability, convex geometry, and minimax optimization.",
      read: "View papers",
      archive: "Research archive", back: "Back to top ↑", source: "GitHub Source", show: "Interactive Showcase →",
      hint: "Scroll to vary p",
    },
    zh: {
      papers: "论文", notes: "随笔", technical: "技术随笔", language: "中文原文",
      intro: "独立数学研究，聚焦高维概率、凸几何与极小极大优化。",
      read: "浏览论文",
      archive: "研究与核验代码仓库", back: "返回顶部 ↑", source: "GitHub 源码", show: "交互图解 →",
      hint: "滚动页面改变 p",
    },
  };
  const toggle = document.getElementById("lang-toggle");
  const list = document.getElementById("paper-list");
  const essays = document.getElementById("note-list");
  let zh = !list;
  try { zh = (localStorage.getItem("language") || (list ? "en" : "zh")) === "zh"; } catch {}

  function render() {
    const t = zh ? labels.zh : labels.en;
    document.documentElement.lang = zh ? "zh-CN" : "en";
    toggle.lang = zh ? "en" : "zh-CN";
    toggle.textContent = zh ? "EN" : "中文";
    document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t[el.dataset.i18n]);
    document.querySelector(".brand").textContent = zh ? "吴双" : author.name;
    const byline = document.querySelector(".affiliation");
    if (!list) {
      byline.textContent = zh ? author.zh : author.en;
      document.querySelector("nav a").textContent = t.papers;
      document.querySelector("nav a + a").textContent = t.notes;
      document.dispatchEvent(new Event("languagechange"));
      return;
    }
    document.querySelector("#name").textContent = zh ? "吴双" : author.name;
    byline.textContent = zh ? author.name + " · 中国银行" : "Bank of China";
    document.title = zh ? author.zh + " · 数学研究" : author.en + " · Mathematical Research";
    list.innerHTML = papers.map((paper, i) => {
      const text = key => paper[zh ? key + "_zh" : key];
      const pages = zh ? paper.pages.replace("pp.", "页") : paper.pages;
      const url = 'papers/paper' + paper.num + '.html';
      return `<li><article>
        <h3><a class="essay paper-title" href="${url}"><span class="num">${paper.num}</span>${text("title")}</a></h3>
        <div class="abstract">
          <div class="meta">${paper.field.split(" · ")[1]} · ${pages}</div>
          <p>${text("summary")}</p>
          <p class="verification">${text("check")}</p>
          <div class="actions">
            <a href="${url}">${t.show}</a>
            <a class="external" href="${paper.pdf}">PDF</a>
            <a class="external" href="${paper.repo}">${t.source}</a>
          </div>
        </div>
      </article></li>`;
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
