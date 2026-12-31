(() => {
  const { papers, notes, author, catalog, engines, utilities = [] } = window.SITE_DATA;
  const labels = {
    en: {
      papers: "Papers", shortNav: "Short", shortPapers: "Short Papers", notes: "Notes", technical: "Technical Notes", language: "Essays in Chinese",
      read: "View papers", openTools: "Tools & Engines", core: "Core Monographs",
      engines: "Engineering tools", toolsNav: "Tools", frontierNav: "Frontier",
      topLink: "Top ↑", utility: "Utility · Standalone App",
      toolsIntro: "Each tool has its own page with installation instructions. See the full benchmarks for 11 research engines or watch the Prune demo.",
      paperBrief: ["What it does", "Innovation", "Optimization"],
      noteBrief: ["Question", "Core idea", "Takeaway"],
      setup: "Install the 11 packages · Python 3.11+ / Original CPU charts",
      overviewAlt: "Eleven engines with their baselines, results and limits",
      overviewCaption: "Compare each engine with its own baseline. The tests use different tasks and units. Select any chart to open it at full size.",
      frontier: "Frontier & Nonconvex Theory", theory: "Arithmetic Tensor Geometry: Theory",
      applied: "Arithmetic Tensor Geometry: Applied & Systems", seeApplied: "Applied & Systems", seeTheory: "Theory ↑",
      archive: "Research archive", back: "Back to top ↑", source: "GitHub Source", show: "Interactive Showcase →",
      hint: "Scroll to vary p",
    },
    zh: {
      papers: "论文", shortNav: "短论文", shortPapers: "短论文", notes: "随笔", technical: "技术随笔", language: "中文原文",
      read: "浏览论文", openTools: "工程工具", core: "核心专著",
      engines: "工程工具与引擎", toolsNav: "工具", frontierNav: "前沿",
      topLink: "回到顶部 ↑", utility: "独立工具 · 开源应用",
      toolsIntro: "每个工具都有独立页面和安装说明，可查看 11 个研究引擎的完整实测结果或 Prune 的操作演示。",
      paperBrief: ["做了什么", "核心创新", "优化与结论"],
      noteBrief: ["讨论什么", "核心观点", "实践启发"],
      setup: "安装 11 个工具包 · Python 3.11 及以上 / 原始 CPU 对照图",
      overviewAlt: "11 个引擎的对照基线、实测结果与适用边界",
      overviewCaption: "各引擎的任务与单位不同，请在同一任务内对照基线，不作跨引擎排名。点击任一图表可查看原图。",
      frontier: "前沿与非凸理论", theory: "算术张量几何：理论",
      applied: "算术张量几何：应用与系统", seeApplied: "应用与系统", seeTheory: "理论 ↑",
      archive: "研究与核验代码仓库", back: "返回顶部 ↑", source: "GitHub 源码", show: "交互图解 →",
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

  const overview = document.getElementById("overview-figure");
  document.getElementById("setup-guide")?.addEventListener("toggle", event => {
    if (!event.target.open || overview.querySelector("img")) return;
    const link = document.createElement("a");
    link.className = "chart-link";
    link.href = overview.dataset.src;
    link.target = "_blank";
    link.rel = "noopener";
    const chart = new Image(1040, 620);
    chart.alt = (zh ? labels.zh : labels.en).overviewAlt;
    chart.src = overview.dataset.src;
    link.append(chart);
    overview.prepend(link);
  });

  function brief(item, headings, fallback) {
    const values = ["what", "innovation", "gain"].map(key => item[zh ? key + "_zh" : key]);
    if (!values.every(value => value?.trim())) return `<p>${fallback}</p>`;
    return `<dl class="paper-brief">${values.map((value, i) =>
      `<div><dt>${headings[i]}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
  }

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
            ${brief(paper, t.paperBrief, text("summary"))}
            <p class="verification">${text("check")}</p>
            <div class="actions">
              <a href="${url}">${t.show}</a>
              <a class="external" href="${paper.pdf}">PDF</a>
              <a class="external" href="${paper.repo}">${t.source}</a>
              ${engine ? `<a class="engine-jump" href="tools/${paper.slug}.html">${engine.package} v${engine.version}</a>` : ""}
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
    const tiers = [1, 2, 3].map(tier => {
      const group = engines.filter(e => e.tier === tier);
      const links = group.map(e =>
        `<a href="tools/${e.id.toLowerCase()}.html"><span>${e.id}</span> ${e.package}${e.mlx ? " + bw_mlx" : ""}</a>`).join("");
      return `<div class="tier-line">${Release.badge(group[0], zh)}<div>${links}</div></div>`;
    });
    if (utilities.length) {
      const links = utilities.map(u =>
        `<a href="tools/${u.slug}.html"><span>${u.id}</span> ${u.package} · ${zh ? u.name_zh : u.name_en}</a>`).join("");
      tiers.push(`<div class="tier-line"><span class="tier-label">${t.utility}</span><div>${links}</div></div>`);
    }
    document.getElementById("tier-index").innerHTML = tiers.join("");
    document.getElementById("installer").innerHTML = Release.installer(zh);
    const chart = overview.querySelector("img");
    if (chart) chart.alt = t.overviewAlt;
    document.getElementById("engine-list").innerHTML = engines.map(e =>
      `<li id="engine-${e.id.toLowerCase()}">${Release.engineCard(e, zh)}</li>`).join("");
    document.getElementById("utility-list").innerHTML = utilities.map(u =>
      `<li id="utility-${u.slug}">${Release.utilityCard(u, zh)}</li>`).join("");
    essays.innerHTML = notes.map(n => `<li><article class="home-entry home-entry-note">
      <div class="home-copy">
        <a class="essay" href="${n.href}"><span class="num">${n.num}</span>${zh ? n.title : n.en}</a>
        <div class="meta note-date">${n.date}</div>
        ${brief(n, t.noteBrief, zh ? n.desc : n.summary)}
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
