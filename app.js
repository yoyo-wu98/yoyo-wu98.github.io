(() => {
  const { papers, notes, author, catalog, engines, utilities = [] } = window.SITE_DATA;
  const labels = {
    en: {
      papers: "Papers", shortNav: "Short papers", shortPapers: "Short Papers", notes: "Notes", technical: "Technical Notes", language: "Essays in Chinese",
      read: "View papers", openTools: "Engineering tools",
      engines: "Engineering tools", toolsNav: "Tools", nonconvexNav: "Nonconvex optimization", frontierNav: "Quantization and spectra",
      utility: "Standalone tools", toolPage: "Tool Page",
      toolsIntro: `${engines.length} CPU reference packages, bw_mlx v0.3.0 for Apple Silicon, ${utilities.length} standalone open-source tools and four Apple M4 Pro tests. Tier 1 means a measured improvement on a specific task; retest with your model and data.`,
      paperBrief: ["What it does", "Innovation", "Results"],
      noteBrief: ["Question", "Core idea", "Takeaway"],
      setup: `Install all ${engines.length} CPU packages (Python 3.11+) and view the original CPU charts`,
      overviewLink: "Open the CPU benchmark chart ↗",
      overviewCaption: "Compare each tool with its own baseline. Tasks and units differ.",
      archive: "Research archive", back: "Back to top ↑", source: "GitHub Source", show: "View paper and interactive figure →",
      hint: "Scroll to vary p",
    },
    zh: {
      papers: "论文", shortNav: "短论文", shortPapers: "短论文", notes: "随笔", technical: "技术随笔", language: "中文原文",
      read: "浏览论文", openTools: "工程工具",
      engines: "工程工具", toolsNav: "工具", nonconvexNav: "非凸优化", frontierNav: "量化与谱",
      utility: "独立开源工具", toolPage: "工具页面",
      toolsIntro: `共列出 ${engines.length} 个 CPU 参考包、适用于 Apple 芯片的 bw_mlx v0.3.0、${utilities.length} 个独立开源工具以及四组 Apple M4 Pro 实测。一级表示在指定任务上测到改进，换模型或数据后请复测。`,
      paperBrief: ["做了什么", "核心方法", "实测与结论"],
      noteBrief: ["讨论什么", "核心观点", "实践启发"],
      setup: `安装全部 ${engines.length} 个 CPU 工具包（Python 3.11 及以上），查看原始 CPU 对照图`,
      overviewLink: "打开 CPU 实测对照图 ↗",
      overviewCaption: "各工具的任务和单位不同，请分别与各自的基线比较。",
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

  function brief(item, headings, fallback) {
    const values = ["what", "innovation", "gain"].map(key => item[zh ? key + "_zh" : key]);
    if (!values.every(value => value?.trim())) return `<p>${fallback}</p>`;
    return `<dl class="paper-brief">${values.map((value, i) =>
      `<div><dt>${headings[i]}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
  }

  const tabs = document.getElementById("paper-tabs");
  const core = papers.filter(p => !p.shortPaper);
  const series = prefix => catalog.filter(p => p.code.startsWith(prefix));
  const nonconvex = catalog.filter(p => p.series === "nonconvex_d7");
  const groups = [
    { key: "core", hash: "#papers", en: "Monographs", zh: "专著", items: core },
    { key: "nonconvex", hash: "#nonconvex", en: "Nonconvex optimization", zh: "非凸优化", items: nonconvex },
    { key: "frontier", hash: "#frontier", en: "Quantization and spectra", zh: "量化与谱", items: series("F") },
    { key: "atg-theory", hash: "#atg-theory", en: "ATG Theory", zh: "ATG 理论", items: series("T") },
    { key: "atg-applied", hash: "#atg-applied", en: "ATG Applied", zh: "ATG 应用", items: series("A") },
    { key: "all", hash: "#papers-all", en: "All", zh: "全部", items: [...core, ...catalog] }
  ];
  const linkedGroup = () => groups.find(group => group.hash === location.hash);
  let current = linkedGroup() || groups[0];

  function entry(paper) {
    const t = zh ? labels.zh : labels.en;
    const seriesName = { M: zh ? "非凸优化专著" : "Nonconvex optimization monograph", N: zh ? "非凸优化：d ≥ 7 及相关维数" : "Nonconvex optimization: d ≥ 7 and related dimensions", F: t.frontierNav, T: zh ? "ATG 理论" : "ATG Theory", A: zh ? "ATG 应用" : "ATG Applied" };
    const text = key => paper[zh ? key + "_zh" : key].replace(" — ", ": ");
    const engine = engines.find(e => e.id === paper.code);
    const subject = paper.field ? paper.field.split(" · ")[1] : seriesName[paper.code[0]];
    const thumb = paper.code ? paper.slug : (paper.shortPaper ? "short" : "paper") + "-" + paper.num;
    const pages = zh ? paper.pages.replace("pp.", "页") : paper.pages;
    const url = paper.standalone ? paper.pdf : 'papers/' + (paper.slug || 'paper' + paper.num) + '.html';
    return `<li><article class="home-entry">
      <div class="home-copy">
        <h3><a class="essay paper-title" href="${url}"><span class="num">${paper.num}</span>${text("title")}</a></h3>
        <div class="abstract">
          <div class="meta">${subject} · ${pages} · ${paper.date}</div>
          ${brief(paper, t.paperBrief, text("summary"))}
          <p class="verification">${text("check")}</p>
          <div class="actions">
            ${paper.standalone ? "" : `<a href="${url}">${t.show}</a>`}
            <a class="external" href="${paper.pdf}">PDF</a>
            <a class="external" href="${paper.repo}">${t.source}</a>
            ${paper.toolSlug ? `<a class="engine-jump" href="tools/${paper.toolSlug}.html">${t.toolPage}</a>` : ""}
            ${engine ? `<a class="engine-jump" href="tools/${paper.slug}.html">${engine.package} v${engine.version}</a>` : ""}
          </div>
        </div>
      </div>
      <a class="home-thumb" href="${url}" aria-label="${text("title")}">
        <canvas class="home-thumb-canvas" data-thumb="${thumb}" aria-hidden="true"></canvas>
      </a>
    </article></li>`;
  }

  function renderPapers() {
    groups.forEach((group, i) => {
      const button = tabs.children[i];
      button.textContent = `${zh ? group.zh : group.en} (${group.items.length})`;
      button.tabIndex = group === current ? 0 : -1;
      button.setAttribute("aria-selected", group === current);
    });
    document.getElementById("paper-panel").setAttribute("aria-labelledby", "tab-" + current.key);
    list.innerHTML = current.items.map(entry).join("");
    document.dispatchEvent(new Event("thumbsready"));
  }

  if (tabs) {
    tabs.innerHTML = groups.map(({ key }) =>
      `<button role="tab" id="tab-${key}" data-tab="${key}" aria-controls="paper-panel"></button>`).join("");
    groups.forEach((group, i) => {
      tabs.children[i].onclick = () => {
        if (group === current) return;
        current = group;
        history.replaceState(null, "", group.hash);
        renderPapers();
      };
    });
    tabs.onkeydown = event => {
      const i = groups.indexOf(current);
      const n = groups.length;
      const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      tabs.children[next].focus();
      tabs.children[next].click();
    };

    // Old paper pages link to series IDs that now live inside #papers.
    const followHash = () => {
      const group = linkedGroup();
      if (!group) return;
      if (group !== current) {
        current = group;
        renderPapers();
      }
      if (group.hash !== "#papers") {
        const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
        document.getElementById("papers").scrollIntoView({ behavior });
      }
    };
    addEventListener("hashchange", followHash);
    requestAnimationFrame(followHash);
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
    document.getElementById("short-list").innerHTML = papers.filter(p => p.shortPaper).map(entry).join("");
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
    const m4 = document.getElementById("m4-benchmarks");
    if (m4 && Release.m4Highlights) m4.innerHTML = Release.m4Highlights(zh);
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
    renderPapers();
    document.dispatchEvent(new Event("languagechange"));
  }
  toggle.onclick = () => {
    zh = !zh;
    try { localStorage.setItem("language", zh ? "zh" : "en"); } catch {}
    render();
  };
  render();
})();
