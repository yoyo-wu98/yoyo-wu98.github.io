(() => {
  const { papers, notes, author, catalog, engines } = window.SITE_DATA;
  const labels = {
    en: {
      papers: "Papers", shortNav: "Short", shortPapers: "Short Papers", notes: "Notes", technical: "Technical Notes", language: "Essays in Chinese",
      read: "View papers", openTools: "Tools & Engines", core: "Core Monographs",
      engines: "Production Engines", toolsNav: "Tools", frontierNav: "Frontier",
      toolsIntro: "Eleven Python packages for quantization, optimization, verification and routing. Use a virtual environment with Python 3.11 or newer for the full set.",
      frontier: "Frontier & Nonconvex Theory", theory: "Arithmetic Tensor Geometry: Theory",
      applied: "Arithmetic Tensor Geometry: Applied & Systems", seeApplied: "Applied & Systems", seeTheory: "Theory ↑",
      archive: "Research archive", back: "Back to top ↑", source: "GitHub Source", show: "Interactive Showcase →",
      hint: "Scroll to vary p",
    },
    zh: {
      papers: "论文", shortNav: "短论文", shortPapers: "短论文", notes: "随笔", technical: "技术随笔", language: "中文原文",
      read: "浏览论文", openTools: "工程工具", core: "核心专著",
      engines: "工程工具与引擎", toolsNav: "工具", frontierNav: "前沿",
      toolsIntro: "11 个 Python 包，涵盖量化、优化、验证与路由等任务。安装全套工具请使用 Python 3.11 或更高版本的虚拟环境。",
      frontier: "前沿与非凸理论", theory: "算术张量几何：理论",
      applied: "算术张量几何：应用与系统", seeApplied: "应用与系统", seeTheory: "理论 ↑",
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
      document.querySelector("nav a:last-of-type").textContent = t.notes;
      document.dispatchEvent(new Event("languagechange"));
      return;
    }
    document.querySelector("#name").textContent = zh ? "吴双" : author.name;
    byline.textContent = zh ? author.name + " · 中国银行" : "Bank of China";
    document.title = zh ? author.zh + " · 数学研究" : author.en + " · Mathematical Research";
    const seriesName = { F: t.frontierNav, T: zh ? "ATG 理论" : "ATG Theory", A: zh ? "ATG 应用" : "ATG Applied" };
    const entry = paper => {
      const text = key => paper[zh ? key + "_zh" : key].replace(" — ", ": ");
      const engine = engines.find(e => e.id === paper.code);
      const subject = paper.field ? paper.field.split(" · ")[1] : seriesName[paper.code[0]];
      const thumb = paper.code ? paper.slug : (paper.shortPaper ? "short" : "paper") + "-" + paper.num;
      const pages = zh ? paper.pages.replace("pp.", "页") : paper.pages;
      const url = 'papers/' + (paper.slug || 'paper' + paper.num) + '.html';
      return `<li><article class="home-entry">
        <div class="home-copy">
          <h3><a class="essay paper-title" href="${url}"><span class="num">${paper.num}</span>${text("title")}</a></h3>
          <div class="abstract">
            <div class="meta">${subject} · ${pages} · ${paper.date}</div>
            <p>${text("summary")}</p>
            <p class="verification">${text("check")}</p>
            <div class="actions">
              <a href="${url}">${t.show}</a>
              <a class="external" href="${paper.pdf}">PDF</a>
              <a class="external" href="${paper.repo}">${t.source}</a>
              ${engine ? `<a class="engine-jump" href="#engine-${paper.slug}">${engine.package} v${engine.version}</a>` : ""}
            </div>
          </div>
        </div>
        <a class="home-thumb" href="${url}" aria-label="${text("title")}">
          <canvas class="home-thumb-canvas" data-thumb="${thumb}" aria-hidden="true"></canvas>
        </a>
      </article></li>`;
    };
    list.innerHTML = papers.filter(p => !p.shortPaper).map(entry).join("");
    document.getElementById("short-list").innerHTML = papers.filter(p => p.shortPaper).map(entry).join("");
    for (const [prefix, id] of [["F", "frontier"], ["T", "theory"], ["A", "applied"]]) {
      document.getElementById(id + "-list").innerHTML =
        catalog.filter(p => p.code.startsWith(prefix)).map(entry).join("");
    }
    document.getElementById("installer").innerHTML = Release.installer(zh);
    document.getElementById("engine-list").innerHTML = engines.map(e =>
      `<li id="engine-${e.id.toLowerCase()}">${Release.engine(e, zh)}</li>`).join("");
    essays.innerHTML = notes.map(n => `<li><article class="home-entry home-entry-note">
      <div class="home-copy">
        <a class="essay" href="${n.href}"><span class="num">${n.num}</span>${zh ? n.title : n.en}</a>
        <div class="meta note-date">${n.date}</div>
        <p>${zh ? n.desc : n.summary}</p>
      </div>
      <a class="home-thumb" href="${n.href}" aria-label="${zh ? n.title : n.en}">
        <canvas class="home-thumb-canvas" data-thumb="note-${n.num}" aria-hidden="true"></canvas>
      </a>
    </article></li>`).join("");
    document.dispatchEvent(new Event("thumbsready"));
    document.dispatchEvent(new Event("languagechange"));
  }
  toggle.onclick = () => {
    zh = !zh;
    try { localStorage.setItem("language", zh ? "zh" : "en"); } catch {}
    render();
  };
  render();
})();
