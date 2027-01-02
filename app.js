(() => {
  const { papers, notes, author, catalog, engines } = window.SITE_DATA;
  const labels = {
    en: {
      papers: "Papers", shortNav: "Short papers", shortPapers: "Short Papers", notes: "Notes", technical: "Technical Notes", language: "Essays in Chinese",
      read: "View papers", openTools: "Engineering tools", core: "Monographs",
      nonconvexNav: "Nonconvex optimization", nonconvex: "Nonconvex optimization and adaptive geometry (d ≥ 7 and related cases, M01, N01–N07)",
      engines: "Engineering tools", toolsNav: "Tools", frontierNav: "Quantization and spectra",
      toolsIntro: "Tier 1 means a measured improvement on a specific task. Retest with your model and data. This page lists 15 CPU reference packages, bw_mlx v0.3.0 for Apple Silicon and four M4 Pro tests.",
      setup: "Install all 15 CPU packages (Python 3.11+) and view the original CPU charts",
      overviewAlt: "CPU results, baselines and limits for each tool",
      overviewCaption: "Compare each tool with its own baseline. Tasks and units differ. Select a chart to enlarge it.",
      frontier: "Quantization, Attention & Spectral Theory", theory: "Arithmetic Tensor Geometry: Theory",
      applied: "Arithmetic Tensor Geometry: Applications and systems", seeApplied: "Applications and systems", seeTheory: "Theory ↑",
      archive: "Research archive", back: "Back to top ↑", source: "GitHub Source", show: "View paper and interactive figure →",
      hint: "Scroll to vary p",
    },
    zh: {
      papers: "论文", shortNav: "短论文", shortPapers: "短论文", notes: "随笔", technical: "技术随笔", language: "中文原文",
      read: "浏览论文", openTools: "工程工具", core: "专著",
      nonconvexNav: "非凸优化", nonconvex: "非凸优化与自适应几何（d ≥ 7 及相关情形，M01、N01–N07）",
      engines: "工程工具", toolsNav: "工具", frontierNav: "量化与谱",
      toolsIntro: "一级表示在指定任务上测到改进。换模型或数据后请复测。这里列出 15 个 CPU 参考包、适用于 Apple 芯片的 bw_mlx v0.3.0 和四组 M4 Pro 实测。",
      setup: "安装全部 15 个 CPU 工具包（Python 3.11 及以上），查看原始 CPU 对照图",
      overviewAlt: "各工具的 CPU 测试结果、对照方法和限制",
      overviewCaption: "各工具的任务和单位不同，请分别与各自的基线比较。点击图表可放大。",
      frontier: "量化、注意力与谱理论", theory: "算术张量几何：理论",
      applied: "算术张量几何：应用与系统", seeApplied: "应用与系统", seeTheory: "理论 ↑",
      archive: "研究与核验代码仓库", back: "返回顶部 ↑", source: "GitHub 源码", show: "查看论文和交互图 →",
      hint: "滚动页面改变 p",
    },
  };
  const toggle = document.getElementById("lang-toggle");
  const list = document.getElementById("paper-list");
  const essays = document.getElementById("note-list");
  // Keep the live formula control in the outer margin, clear of the full-width plates.
  if (list && "IntersectionObserver" in window) {
    const formula = document.getElementById("formula");
    new IntersectionObserver(([entry]) => {
      formula.classList.toggle("beside-tools", entry.isIntersecting);
    }).observe(document.getElementById("tools"));
  }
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
    const seriesName = {
      M: zh ? "非凸优化专著" : "Nonconvex optimization monograph",
      N: zh ? "非凸优化：d ≥ 7 及相关维数" : "Nonconvex optimization: d ≥ 7 and related dimensions",
      F: zh ? "量化与谱" : "Quantization and spectra",
      T: zh ? "ATG 理论" : "ATG Theory",
      A: zh ? "ATG 应用" : "ATG Applied"
    };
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
    document.getElementById("nonconvex-list").innerHTML =
      catalog.filter(p => p.series === "nonconvex_d7").map(entry).join("");
    document.getElementById("short-list").innerHTML = papers.filter(p => p.shortPaper).map(entry).join("");
    for (const [prefix, id] of [["F", "frontier"], ["T", "theory"], ["A", "applied"]]) {
      document.getElementById(id + "-list").innerHTML =
        catalog.filter(p => p.code.startsWith(prefix)).map(entry).join("");
    }
    document.getElementById("tier-index").innerHTML = [1, 2, 3].map(tier => {
      const group = engines.filter(e => e.tier === tier);
      const links = group.map(e =>
        `<a href="#engine-${e.id.toLowerCase()}"><span>${e.id}</span> ${e.package}${e.mlx ? " + bw_mlx" : ""}</a>`).join("");
      return `<div class="tier-line">${Release.badge(group[0], zh)}<div>${links}</div></div>`;
    }).join("");
    document.getElementById("installer").innerHTML = Release.installer(zh);
    const m4 = document.getElementById("m4-benchmarks");
    if (m4 && Release.m4Highlights) m4.innerHTML = Release.m4Highlights(zh);
    document.querySelector(".tool-overview-fig img").alt = t.overviewAlt;
    const tools = document.getElementById("engine-list");
    // A language switch should not close the comparison someone is reading.
    const expanded = [...tools.querySelectorAll("details[open]")].map(el => el.id);
    const firstRender = !tools.childElementCount;
    tools.innerHTML = engines.map(e =>
      `<li id="engine-${e.id.toLowerCase()}">${Release.engine(e, zh)}</li>`).join("");
    if (!firstRender) {
      tools.querySelectorAll("details").forEach(el => { el.open = expanded.includes(el.id); });
    }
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
